/**
 * 管理者ユーザー管理エッジファンクション
 * ユーザーのステータス変更・削除・停止・再開機能
 * 
 * ## コマンド一覧
 * 
 * ### 1. ユーザーステータス変更
 * ```json
 * {
 *   "action": "change-status",
 *   "user_id": "uuid",
 *   "status": "approved" | "rejected"
 * }
 * ```
 * 
 * ### 2. ユーザー削除
 * ```json
 * {
 *   "action": "delete-user",
 *   "deleteUserId": "uuid"
 * }
 * ```
 * 
 * ### 3. ユーザー停止・再開
 * ```json
 * {
 *   "action": "suspend-user",
 *   "user_id": "uuid",
 *   "status": "active" | "suspended"
 * }
 * ```
 */

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders } from '../_shared/cors.ts';
import { supabaseService, isAppAdmin } from '../_shared/supabase.ts';

// ユーザーステータス変更リクエスト型定義
interface UserStatusRequest {
  user_id: string;
  status: 'approved' | 'rejected';
}

// ユーザー削除リクエスト型定義
interface UserDeleteRequest {
  deleteUserId: string;
}

// ユーザー停止・再開リクエスト型定義
interface UserSuspendRequest {
  user_id: string;
  status: 'active' | 'suspended';
}

// 管理者がユーザーのステータスを変更する
async function handleUserStatusChange(request: UserStatusRequest): Promise<{ success: boolean; message: string }> {
  const { user_id, status } = request;

  if (!user_id || !status) {
    throw new Error('Missing required parameters');
  }

  // ユーザー設定の更新
  const { error: updateError } = await supabaseService
    .from('user_settings')
    .update({ 
      is_app_admin: status === 'approved' ? true : false,
      updated_at: new Date().toISOString()
    })
    .eq("id", user_id);

  if (updateError) {
    console.error('Error updating user settings:', updateError);
    throw new Error(`ユーザー設定更新エラー: ${updateError.message}`);
  }

  return { success: true, message: `ユーザーステータスが${status}に変更されました` };
}

// 管理者ユーザーのみがユーザーを削除できる関数
async function handleUserDelete(request: UserDeleteRequest): Promise<{ success: boolean; message: string }> {
  const { deleteUserId } = request;
  
  if (!deleteUserId) {
    throw new Error('deleteUserId is required');
  }

  // auth.usersから削除（リレーションにより他のテーブルも自動削除）
  const { error: deleteAuthUserError } = await supabaseService.auth.admin.deleteUser(deleteUserId);
  if (deleteAuthUserError) {
    console.error('Failed to delete auth user:', deleteAuthUserError.message);
    throw new Error(`ユーザー削除エラー: ${deleteAuthUserError.message}`);
  }

  return { success: true, message: 'User deleted successfully' };
}

// 管理者がユーザーの停止・再開を制御する関数
async function handleUserSuspend(request: UserSuspendRequest): Promise<{ success: boolean; message: string }> {
  const { user_id, status } = request;
  
  if (!user_id || !status) {
    throw new Error('Missing required parameters');
  }

  // auth.usersのステータスを更新
  const { error: updateError } = await supabaseService.auth.admin.updateUserById(user_id, {
    ban_duration: status === 'suspended' ? '876000h' : 'none' // 100年 = 実質無期限停止
  });

  if (updateError) {
    console.error('Failed to update user status:', updateError.message);
    throw new Error(`ユーザー状態更新エラー: ${updateError.message}`);
  }

  const action = status === 'suspended' ? '停止' : '再開';
  return { success: true, message: `ユーザーが${action}されました` };
}

// メイン処理
serve(async (req) => {
  // CORS対応
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  if (req.method !== 'POST') {
    return new Response(
      JSON.stringify({ success: false, error: 'Method not allowed' }),
      { status: 405, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  try {
    // 管理者権限チェック
    if (!await isAppAdmin(req)) {
      throw new Error('管理者権限が必要です');
    }

    const body = await req.json();
    const { action } = body;

    let result;

    if (action === 'change-status') {
      result = await handleUserStatusChange(body as UserStatusRequest);
    } else if (action === 'delete-user') {
      result = await handleUserDelete(body as UserDeleteRequest);
    } else if (action === 'suspend-user') {
      result = await handleUserSuspend(body as UserSuspendRequest);
    } else {
      throw new Error('Invalid action. Use "change-status", "delete-user", or "suspend-user"');
    }

    return new Response(
      JSON.stringify(result),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error: any) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
