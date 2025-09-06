/**
 * マイページメインコンポーネント
 * プロフィール表示・編集、パスワード変更機能を提供
 */

import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { User, Lock, Settings } from 'lucide-react';
import { ProfileForm } from './ProfileForm';
import { PasswordChangeDialog } from './PasswordChangeDialog';
import { AuthService, ProfileService } from '@/plugins/user-auth';
import { supabase } from '@/integrations/supabase/client';
import type { User as SupabaseUser } from '@supabase/supabase-js';

interface MyPageProps {
  user?: SupabaseUser | null;
}

export const MyPage: React.FC<MyPageProps> = ({ user }) => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('profile');

  // サービスインスタンスを作成
  const authService = new AuthService(supabase);
  const profileService = new ProfileService(supabase);

  const handleProfileSuccess = (message: string) => {
    toast({
      title: "成功",
      description: message,
    });
  };

  const handleProfileError = (error: string) => {
    toast({
      title: "エラー",
      description: error,
      variant: "destructive",
    });
  };

  const handlePasswordSuccess = () => {
    toast({
      title: "成功",
      description: "パスワードを更新しました",
    });
  };

  const handlePasswordError = (error: string) => {
    toast({
      title: "エラー",
      description: error,
      variant: "destructive",
    });
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card>
          <CardContent className="p-6 text-center">
            <p className="text-muted-foreground">ログインが必要です</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">

      {/* タブナビゲーション */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="bg-gray-800/90 backdrop-blur-sm border border-gray-600/50 p-1 grid grid-cols-2 w-80">
            <TabsTrigger 
              value="profile" 
              className="flex items-center gap-2 data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
            >
              <User className="w-4 h-4" />
              プロフィール
            </TabsTrigger>
            <TabsTrigger 
              value="password" 
              className="flex items-center gap-2 data-[state=active]:bg-purple-500/20 data-[state=active]:text-purple-400"
            >
              <Lock className="w-4 h-4" />
              パスワード
            </TabsTrigger>
          </TabsList>
        </div>

        {/* プロフィールタブ */}
        <TabsContent value="profile" className="space-y-6">
          <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-600/50 rounded-xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-500/20 mb-4">
                <Settings className="w-6 h-6 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">プロフィール設定</h2>
              <p className="text-gray-400">
                表示名やアバター、自己紹介を設定できます
              </p>
            </div>
            <ProfileForm
              profileService={profileService}
              userId={user.id}
              onSuccess={handleProfileSuccess}
              onError={handleProfileError}
            />
          </div>
        </TabsContent>

        {/* パスワードタブ */}
        <TabsContent value="password" className="space-y-6">
          <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-600/50 rounded-xl p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-purple-500/20 mb-4">
                <Lock className="w-6 h-6 text-purple-400" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">パスワード変更</h2>
              <p className="text-gray-400 mb-6">
                セキュリティのため、定期的にパスワードを変更することをお勧めします
              </p>
              <PasswordChangeDialog
                authService={authService}
                onSuccess={handlePasswordSuccess}
                onError={handlePasswordError}
              >
                <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-8 py-3 rounded-lg font-medium">
                  <Lock className="w-4 h-4 mr-2" />
                  パスワードを変更
                </Button>
              </PasswordChangeDialog>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};
