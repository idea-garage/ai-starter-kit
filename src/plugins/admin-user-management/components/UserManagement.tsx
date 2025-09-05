/**
 * ユーザー管理コンポーネント
 */

import React, { useState, useEffect } from 'react';
import { UserInfo, ManagementResponse } from '../types.ts';
import { AdminService } from '../services/admin.service.ts';

interface UserManagementProps {
  adminService: AdminService;
  authToken: string;
  supabaseClient: any;
  onSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

export const UserManagement: React.FC<UserManagementProps> = ({
  adminService,
  authToken,
  supabaseClient,
  onSuccess,
  onError
}) => {
  const [users, setUsers] = useState<UserInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const response = await adminService.getUserList(supabaseClient);
      
      if (response.success) {
        setUsers(response.users || []);
      } else {
        setError(response.error || 'ユーザー一覧の取得に失敗しました');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (userId: string, status: 'approved' | 'rejected') => {
    setActionLoading(userId);
    
    try {
      const response = await adminService.changeUserStatus({ userId, status }, authToken);
      
      if (response.success) {
        onSuccess?.(response.message || 'ステータスを変更しました');
        await loadUsers(); // 一覧を更新
      } else {
        onError?.(response.error || 'ステータスの変更に失敗しました');
      }
    } catch (err) {
      onError?.(err instanceof Error ? err.message : '不明なエラーが発生しました');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (userId: string) => {
    if (!confirm('このユーザーを削除しますか？この操作は取り消せません。')) {
      return;
    }

    setActionLoading(userId);
    
    try {
      const response = await adminService.deleteUser({ deleteUserId: userId }, authToken);
      
      if (response.success) {
        onSuccess?.(response.message || 'ユーザーを削除しました');
        await loadUsers(); // 一覧を更新
      } else {
        onError?.(response.error || 'ユーザーの削除に失敗しました');
      }
    } catch (err) {
      onError?.(err instanceof Error ? err.message : '不明なエラーが発生しました');
    } finally {
      setActionLoading(null);
    }
  };

  const handleSuspend = async (userId: string, status: 'active' | 'suspended') => {
    setActionLoading(userId);
    
    try {
      const response = await adminService.suspendUser({ userId, status }, authToken);
      
      if (response.success) {
        onSuccess?.(response.message || 'ユーザーのステータスを変更しました');
        await loadUsers(); // 一覧を更新
      } else {
        onError?.(response.error || 'ステータスの変更に失敗しました');
      }
    } catch (err) {
      onError?.(err instanceof Error ? err.message : '不明なエラーが発生しました');
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return <div>ユーザー一覧を読み込み中...</div>;
  }

  if (error) {
    return (
      <div className="text-red-600">
        <p>エラー: {error}</p>
        <button
          onClick={loadUsers}
          className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          再試行
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium text-gray-900">ユーザー管理</h3>
        <button
          onClick={loadUsers}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          更新
        </button>
      </div>

      {users.length === 0 ? (
        <p className="text-gray-500">ユーザーがありません</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  メールアドレス
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ステータス
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  管理者
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  作成日時
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  操作
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {user.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.status === 'active' 
                        ? 'bg-green-100 text-green-800'
                        : user.status === 'suspended'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {user.status === 'active' ? 'アクティブ' : 
                       user.status === 'suspended' ? '停止中' : '承認待ち'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      user.isAppAdmin 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {user.isAppAdmin ? '管理者' : '一般ユーザー'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {new Date(user.createdAt).toLocaleString('ja-JP')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 space-x-2">
                    {user.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleStatusChange(user.id, 'approved')}
                          disabled={actionLoading === user.id}
                          className="text-green-600 hover:text-green-900 disabled:opacity-50"
                        >
                          承認
                        </button>
                        <button
                          onClick={() => handleStatusChange(user.id, 'rejected')}
                          disabled={actionLoading === user.id}
                          className="text-red-600 hover:text-red-900 disabled:opacity-50"
                        >
                          拒否
                        </button>
                      </>
                    )}
                    
                    {user.status === 'active' && (
                      <button
                        onClick={() => handleSuspend(user.id, 'suspended')}
                        disabled={actionLoading === user.id}
                        className="text-yellow-600 hover:text-yellow-900 disabled:opacity-50"
                      >
                        停止
                      </button>
                    )}
                    
                    {user.status === 'suspended' && (
                      <button
                        onClick={() => handleSuspend(user.id, 'active')}
                        disabled={actionLoading === user.id}
                        className="text-green-600 hover:text-green-900 disabled:opacity-50"
                      >
                        再開
                      </button>
                    )}
                    
                    <button
                      onClick={() => handleDelete(user.id)}
                      disabled={actionLoading === user.id}
                      className="text-red-600 hover:text-red-900 disabled:opacity-50"
                    >
                      削除
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
