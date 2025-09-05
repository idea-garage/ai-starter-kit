/**
 * Supabaseクライアント共通設定
 */

export const SUPABASE_PROJECT_ID = Deno.env.get('SB_PROJECT_ID');

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';
import type { Database } from '../types.ts';

// 環境変数から設定を取得
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Supabase設定が不足しています: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY');
}

// サービスロール用クライアント（エッジファンクション用）
export const supabaseService = createClient<Database>(supabaseUrl, supabaseServiceKey);

// ヘッダーからユーザーIDを取得する共通関数
export async function getUserIdFromHeader(request: Request): Promise<string> {
  // AuthorizationヘッダーからJWTトークンを取得
  const authHeader = request.headers.get('Authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new Error('Authorization header missing or invalid');
  }
  
  const token = authHeader.replace('Bearer ', '');
  
  // JWTトークンを検証してユーザー情報を取得
  const { data: { user }, error: authError } = await supabaseService.auth.getUser(token);
  if (authError || !user) {
    throw new Error('User not authenticated');
  }

  return user.id;
}

// 管理者権限をチェックする関数
export async function isAppAdmin(request: Request): Promise<boolean> {
  try {
    const userId = await getUserIdFromHeader(request);
    
    // user_settingsから管理者フラグを取得
    const { data: userSettings, error } = await supabaseService
      .from('user_settings')
      .select('is_app_admin')
      .eq('id', userId)
      .single();

    if (error || !userSettings) {
      console.error('ユーザー設定取得エラー:', error);
      return false;
    }

    return userSettings.is_app_admin === true;
  } catch (error) {
    console.error('管理者権限チェックエラー:', error);
    return false;
  }
}
