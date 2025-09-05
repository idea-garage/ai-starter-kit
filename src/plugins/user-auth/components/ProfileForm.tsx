/**
 * プロフィール更新フォームコンポーネント
 */

import React, { useState, useEffect } from 'react';
import { UpdateProfileRequest, UserProfile } from '../types.ts';
import { ProfileService } from '../services/profile.service.ts';

interface ProfileFormProps {
  profileService: ProfileService;
  userId: string;
  onSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

export const ProfileForm: React.FC<ProfileFormProps> = ({
  profileService,
  userId,
  onSuccess,
  onError
}) => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [formData, setFormData] = useState<UpdateProfileRequest>({
    displayName: '',
    avatarUrl: '',
    bio: ''
  });
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      setProfileLoading(true);
      const profileData = await profileService.getProfile(userId);
      
      if (profileData) {
        setProfile(profileData);
        setFormData({
          displayName: profileData.displayName || '',
          avatarUrl: profileData.avatarUrl || '',
          bio: profileData.bio || ''
        });
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : 'プロフィールの読み込みに失敗しました');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await profileService.updateProfile(userId, formData);
      
      if (result.success) {
        onSuccess?.('プロフィールを更新しました');
        await loadProfile(); // プロフィールを再読み込み
      } else {
        onError?.(result.error || 'プロフィールの更新に失敗しました');
      }
    } catch (error) {
      onError?.(error instanceof Error ? error.message : '不明なエラーが発生しました');
    } finally {
      setLoading(false);
    }
  };

  if (profileLoading) {
    return <div>プロフィールを読み込み中...</div>;
  }

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-4">プロフィール設定</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            メールアドレス
          </label>
          <input
            type="email"
            value={profile?.email || ''}
            disabled
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm bg-gray-50 text-gray-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            表示名
          </label>
          <input
            type="text"
            value={formData.displayName}
            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="表示名を入力してください"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            アバターURL（任意）
          </label>
          <input
            type="url"
            value={formData.avatarUrl}
            onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="https://example.com/avatar.jpg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            自己紹介（任意）
          </label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            rows={4}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            placeholder="自己紹介を入力してください"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
        >
          {loading ? '更新中...' : 'プロフィールを更新'}
        </button>
      </form>
    </div>
  );
};
