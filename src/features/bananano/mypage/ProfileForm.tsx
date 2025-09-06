/**
 * プロフィール更新フォームコンポーネント
 */

import React, { useState, useEffect } from 'react';
import { UpdateProfileRequest, UserProfile } from '@/plugins/user-auth/types.ts';
import { ProfileService } from '@/plugins/user-auth/services/profile.service.ts';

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
      
      console.log('Profile data:', profileData);
      console.log('User ID:', userId);
      
      if (profileData) {
        setProfile(profileData);
        setFormData({
          displayName: profileData.displayName || '',
          avatarUrl: profileData.avatarUrl || '',
          bio: profileData.bio || ''
        });
        console.log('Form data set:', {
          displayName: profileData.displayName || '',
          avatarUrl: profileData.avatarUrl || '',
          bio: profileData.bio || ''
        });
      } else {
        console.log('No profile data found');
      }
    } catch (error) {
      console.error('Profile load error:', error);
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
    return (
      <div className="max-w-md mx-auto text-center py-8">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-500/20 mb-4">
          <div className="w-6 h-6 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p className="text-gray-400">プロフィールを読み込み中...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            表示名
          </label>
          <input
            type="text"
            value={formData.displayName}
            onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-colors"
            placeholder="表示名を入力してください"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            アバターURL（任意）
          </label>
          <input
            type="url"
            value={formData.avatarUrl}
            onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-colors"
            placeholder="https://example.com/avatar.jpg"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            自己紹介（任意）
          </label>
          <textarea
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 rounded-lg bg-gray-700/50 border border-gray-600 text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 focus:outline-none transition-colors resize-none"
            placeholder="自己紹介を入力してください"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium hover:from-purple-600 hover:to-pink-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02]"
        >
          {loading ? '更新中...' : 'プロフィールを更新'}
        </button>
      </form>
    </div>
  );
};
