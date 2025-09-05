import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/features/shared/ui/card';
import { Button } from '@/features/shared/ui/button';
import { Input } from '@/features/shared/ui/input';
import { Label } from '@/features/shared/ui/label';
import { Switch } from '@/features/shared/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/features/shared/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/features/shared/ui/avatar';
import { Separator } from '@/features/shared/ui/separator';
import { Badge } from '@/features/shared/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';

// ユーザープロフィール型定義（実際のDBスキーマに合わせて修正）
interface UserProfile {
  id: string;
  display_name: string;
  avatar_url: string;
  bio: string;
  username: string;
  is_engineer: boolean;
  engineer_profile_completed: boolean;
  total_developer_points: number;
  sns_links: any;
  ai_profile_generated_at: string;
  created_at: string;
  updated_at: string;
}

// ユーザー設定型定義（実際のDBスキーマに合わせて修正）
interface UserSettings {
  id: string;
  email: string;
  email_notification: string;
  marketing_emails: boolean;
  theme_preference: string;
  language_preference: string;
  display_currency: string;
  onboarding_completed: boolean;
  is_app_admin: boolean;
  email_from_name?: string;
  email_from_domain?: string;
  email_reply_to?: string;
  created_at: string;
  updated_at: string;
}

export const MyPage: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  // プロフィールと設定の読み込み
  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      // プロフィールと設定を並行取得
      const [profileResult, settingsResult] = await Promise.all([
        supabase
          .from('user_profiles')
          .select('*')
          .eq('id', user.id)
          .single(),
        supabase
          .from('user_settings')
          .select('*')
          .eq('id', user.id)
          .single()
      ]);

      if (profileResult.data) setProfile(profileResult.data);
      if (settingsResult.data) setSettings(settingsResult.data);
    } catch (error) {
      console.error('ユーザーデータの読み込みエラー:', error);
      toast({
        title: "エラー",
        description: "ユーザー情報の読み込みに失敗しました",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  // プロフィール更新
  const updateProfile = async () => {
    if (!profile) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({
          display_name: profile.display_name,
          bio: profile.bio,
          username: profile.username,
          updated_at: new Date().toISOString()
        })
        .eq('id', profile.id);

      if (error) throw error;

      toast({
        title: "成功",
        description: "プロフィールを更新しました"
      });
    } catch (error) {
      console.error('プロフィール更新エラー:', error);
      toast({
        title: "エラー",
        description: "プロフィールの更新に失敗しました",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  // 設定更新
  const updateSettings = async () => {
    if (!settings) return;
    
    setSaving(true);
    try {
      const { error } = await supabase
        .from('user_settings')
        .update({
          email_notification: settings.email_notification,
          marketing_emails: settings.marketing_emails,
          theme_preference: settings.theme_preference,
          language_preference: settings.language_preference,
          email_from_name: settings.email_from_name,
          email_from_domain: settings.email_from_domain,
          email_reply_to: settings.email_reply_to,
          updated_at: new Date().toISOString()
        })
        .eq('id', settings.id);

      if (error) throw error;

      toast({
        title: "成功",
        description: "設定を更新しました"
      });
    } catch (error) {
      console.error('設定更新エラー:', error);
      toast({
        title: "エラー",
        description: "設定の更新に失敗しました",
        variant: "destructive"
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center">読み込み中...</div>
      </div>
    );
  }

  if (!profile || !settings) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center text-red-500">ユーザー情報が見つかりません</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex items-center space-x-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src={profile.avatar_url || undefined} />
          <AvatarFallback>
            {profile.display_name?.charAt(0) || 'U'}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">{profile.display_name || 'ユーザー'}</h1>
          <Badge variant="secondary">メンバー</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* プロフィール設定 */}
        <Card>
          <CardHeader>
            <CardTitle>プロフィール設定</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="display_name">表示名</Label>
              <Input
                id="display_name"
                value={profile.display_name || ''}
                onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                placeholder="表示名を入力"
              />
            </div>

            <div>
              <Label htmlFor="bio">自己紹介</Label>
              <Input
                id="bio"
                value={profile.bio || ''}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                placeholder="自己紹介を入力"
              />
            </div>

            <div>
              <Label htmlFor="username">ユーザー名</Label>
              <Input
                id="username"
                value={profile.username || ''}
                onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                placeholder="ユーザー名を入力"
              />
            </div>

            <Button onClick={updateProfile} disabled={saving} className="w-full">
              {saving ? '保存中...' : 'プロフィールを保存'}
            </Button>
          </CardContent>
        </Card>

        {/* アプリケーション設定 */}
        <Card>
          <CardHeader>
            <CardTitle>アプリケーション設定</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="email_notifications">メール通知</Label>
              <Switch
                id="marketing_emails"
                checked={settings.marketing_emails}
                onCheckedChange={(checked) => 
                  setSettings({ ...settings, marketing_emails: checked })
                }
              />
            </div>

            <div>
              <Label htmlFor="theme_preference">テーマ</Label>
              <Select
                value={settings.theme_preference}
                onValueChange={(value) =>
                  setSettings({ ...settings, theme_preference: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">ライト</SelectItem>
                  <SelectItem value="dark">ダーク</SelectItem>
                  <SelectItem value="auto">自動</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="language_preference">言語</Label>
              <Select
                value={settings.language_preference}
                onValueChange={(value) =>
                  setSettings({ ...settings, language_preference: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ja">日本語</SelectItem>
                  <SelectItem value="en">English</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={updateSettings} disabled={saving} className="w-full">
              {saving ? '保存中...' : '設定を保存'}
            </Button>
          </CardContent>
        </Card>

        {/* メール設定 */}
        <Card>
          <CardHeader>
            <CardTitle>メール設定</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="email_from_name">送信者名</Label>
              <Input
                id="email_from_name"
                value={settings.email_from_name || ''}
                onChange={(e) => setSettings({ ...settings, email_from_name: e.target.value })}
                placeholder="Bananano"
              />
            </div>

            <div>
              <Label htmlFor="email_from_domain">送信ドメイン</Label>
              <Input
                id="email_from_domain"
                value={settings.email_from_domain || ''}
                onChange={(e) => setSettings({ ...settings, email_from_domain: e.target.value })}
                placeholder="noreply@bananano.com"
              />
            </div>

            <div>
              <Label htmlFor="email_reply_to">返信先</Label>
              <Input
                id="email_reply_to"
                value={settings.email_reply_to || ''}
                onChange={(e) => setSettings({ ...settings, email_reply_to: e.target.value })}
                placeholder="support@bananano.com"
              />
            </div>

            <Button onClick={updateSettings} disabled={saving} className="w-full">
              {saving ? '保存中...' : 'メール設定を保存'}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* アカウント情報 */}
      <Card>
        <CardHeader>
          <CardTitle>アカウント情報</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>ユーザーID</Label>
              <div className="text-sm text-muted-foreground font-mono">
                {profile.id}
              </div>
            </div>
            <div>
              <Label>登録日</Label>
              <div className="text-sm text-muted-foreground">
                {new Date(profile.created_at).toLocaleDateString('ja-JP')}
              </div>
            </div>
          </div>
          
          <Separator />
          
          <div className="flex space-x-2">
            <Button variant="outline" size="sm">
              パスワード変更
            </Button>
            <Button variant="outline" size="sm">
              アカウント削除
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
