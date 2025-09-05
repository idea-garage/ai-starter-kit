/**
 * パスワード再発行フォームコンポーネント
 */

import React, { useState } from 'react';
import { ResetPasswordRequest, AuthResponse } from '../types.ts';
import { AuthService } from '../services/auth.service.ts';

interface ResetPasswordFormProps {
  authService: AuthService;
  onSuccess?: (response: AuthResponse) => void;
  onError?: (error: string) => void;
}

export const ResetPasswordForm: React.FC<ResetPasswordFormProps> = ({
  authService,
  onSuccess,
  onError
}) => {
  const [formData, setFormData] = useState<ResetPasswordRequest>({
    email: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.resetPassword(formData);
      
      if (response.success) {
        onSuccess?.(response);
        // フォームをリセット
        setFormData({ email: '' });
      } else {
        onError?.(response.error || 'パスワード再発行に失敗しました');
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-4">パスワード再発行</h2>
      <p className="text-sm text-gray-600 mb-4">
        登録されているメールアドレスを入力してください。パスワード再発行のリンクを送信します。
      </p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            メールアドレス
          </label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="example@example.com"
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? '送信中...' : 'パスワード再発行メールを送信'}
        </button>
      </form>
    </div>
  );
};
