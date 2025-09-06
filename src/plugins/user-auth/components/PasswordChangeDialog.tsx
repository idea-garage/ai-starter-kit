/**
 * パスワード変更ダイアログコンポーネント
 */

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { UpdatePasswordRequest, AuthResponse } from '@/plugins/user-auth/types.ts';
import { AuthService } from '@/plugins/user-auth/services/auth.service.ts';

interface PasswordChangeDialogProps {
  authService: AuthService;
  onSuccess?: (response: AuthResponse) => void;
  onError?: (error: string) => void;
  children: React.ReactNode;
}

export const PasswordChangeDialog: React.FC<PasswordChangeDialogProps> = ({
  authService,
  onSuccess,
  onError,
  children
}) => {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState<UpdatePasswordRequest>({
    currentPassword: '', // 使用しないが型のため残す
    newPassword: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPasswords, setShowPasswords] = useState({
    new: false,
    confirm: false
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await authService.updatePassword(formData);
      
      if (response.success) {
        onSuccess?.(response);
        // フォームをリセット
        setFormData({
          currentPassword: '',
          newPassword: '',
          confirmPassword: ''
        });
        setOpen(false);
      } else {
        onError?.(response.error || 'パスワードの更新に失敗しました');
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = (field: 'new' | 'confirm') => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev[field]
    }));
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-gray-800 border-gray-600">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-white">
            <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-purple-500/20">
              <Lock className="w-4 h-4 text-purple-400" />
            </div>
            パスワード変更
          </DialogTitle>
          <DialogDescription className="text-gray-400">
            新しいパスワードを設定してください
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              新しいパスワード
            </label>
            <div className="relative">
              <input
                type={showPasswords.new ? "text" : "password"}
                value={formData.newPassword}
                onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                className="w-full px-4 py-3 pr-12 rounded-lg bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-colors"
                placeholder="新しいパスワードを入力"
                required
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('new')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
              >
                {showPasswords.new ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            <p className="mt-2 text-sm text-gray-400">
              6文字以上で入力してください
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              新しいパスワード（確認）
            </label>
            <div className="relative">
              <input
                type={showPasswords.confirm ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-4 py-3 pr-12 rounded-lg bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-colors"
                placeholder="新しいパスワードを再入力"
                required
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('confirm')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
              >
                {showPasswords.confirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700"
            >
              キャンセル
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50"
            >
              {loading ? '更新中...' : 'パスワードを更新'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
