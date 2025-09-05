-- ベーステーブル初期化

-- 1. ユーザープロファイルテーブル
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  website_url TEXT,
  location TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. ユーザー設定テーブル
CREATE TABLE IF NOT EXISTS user_settings (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  email_notifications BOOLEAN DEFAULT true,
  stripe_customer_id TEXT,
  theme_preference TEXT CHECK (theme_preference IN ('light', 'dark', 'auto')) DEFAULT 'auto',
  language TEXT DEFAULT 'ja',
  status TEXT CHECK (status IN ('active', 'suspended', 'pending')) DEFAULT 'active',
  is_app_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. インデックス作成
CREATE INDEX IF NOT EXISTS idx_user_profiles_id ON user_profiles(id);
CREATE INDEX IF NOT EXISTS idx_user_settings_id ON user_settings(id);
CREATE INDEX IF NOT EXISTS idx_user_settings_stripe_customer_id ON user_settings(stripe_customer_id);
CREATE INDEX IF NOT EXISTS idx_user_settings_status ON user_settings(status);
CREATE INDEX IF NOT EXISTS idx_user_settings_is_app_admin ON user_settings(is_app_admin);

-- 4. RLS有効化
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_settings ENABLE ROW LEVEL SECURITY;

-- 5. RLSポリシー

-- user_profiles は選択、更新が可能（CDはバックエンドのみ）
CREATE POLICY "select_user_profiles_own" ON user_profiles
  FOR SELECT USING ((select auth.uid()) IS NOT NULL);

CREATE POLICY "update_user_profiles_own" ON user_profiles
  FOR UPDATE USING ((select auth.uid())= id);
  with check ((select auth.uid()) = id);

-- user_settings は選択のみ可能（CUDはバックエンドのみ）
CREATE POLICY "select_user_settings_own" ON user_settings
  FOR SELECT USING ((select auth.uid()) = id or is_app_admin());

-- 管理者判定用関数
create function is_app_admin()
returns boolean as $$
begin
  return (select is_app_admin from user_settings where id = (select auth.uid()));
end;
$$ language 'plpgsql';

-- 6. トリガー関数（updated_at自動更新）
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_user_profiles_updated_at
  BEFORE UPDATE ON user_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_user_settings_updated_at
  BEFORE UPDATE ON user_settings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();