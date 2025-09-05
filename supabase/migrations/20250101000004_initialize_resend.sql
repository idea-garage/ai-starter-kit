-- Resendメール送信プラグイン用テーブル

-- メール送信履歴テーブル
CREATE TABLE IF NOT EXISTS email_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  resend_email_id TEXT UNIQUE,
  recipient_email TEXT NOT NULL,
  recipient_name TEXT,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  email_type TEXT NOT NULL CHECK (email_type IN ('text', 'html', 'template')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'sent', 'delivered', 'bounced', 'failed')),
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high')),
  template_id TEXT,
  variables JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  bounced_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- メールテンプレートテーブル
CREATE TABLE IF NOT EXISTS email_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  template_id TEXT NOT NULL,
  name TEXT NOT NULL,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  variables JSONB DEFAULT '[]',
  is_active BOOLEAN DEFAULT TRUE,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, template_id)
);

-- メール統計テーブル
CREATE TABLE IF NOT EXISTS email_stats (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  date DATE NOT NULL,
  total_sent INTEGER DEFAULT 0,
  delivered INTEGER DEFAULT 0,
  bounced INTEGER DEFAULT 0,
  failed INTEGER DEFAULT 0,
  delivery_rate DECIMAL(5,2) DEFAULT 0.00,
  bounce_rate DECIMAL(5,2) DEFAULT 0.00,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, date)
);

-- user_settingsテーブルにメール設定カラムを追加
ALTER TABLE user_settings 
ADD COLUMN IF NOT EXISTS email_from_name TEXT,
ADD COLUMN IF NOT EXISTS email_from_domain TEXT,
ADD COLUMN IF NOT EXISTS email_reply_to TEXT;

-- インデックス作成
CREATE INDEX IF NOT EXISTS idx_email_history_user_id ON email_history(user_id);
CREATE INDEX IF NOT EXISTS idx_email_history_resend_email_id ON email_history(resend_email_id);
CREATE INDEX IF NOT EXISTS idx_email_history_status ON email_history(status);
CREATE INDEX IF NOT EXISTS idx_email_history_created_at ON email_history(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_email_history_recipient_email ON email_history(recipient_email);

CREATE INDEX IF NOT EXISTS idx_email_templates_user_id ON email_templates(user_id);
CREATE INDEX IF NOT EXISTS idx_email_templates_template_id ON email_templates(template_id);
CREATE INDEX IF NOT EXISTS idx_email_templates_is_active ON email_templates(is_active);

CREATE INDEX IF NOT EXISTS idx_email_stats_user_id ON email_stats(user_id);
CREATE INDEX IF NOT EXISTS idx_email_stats_date ON email_stats(date);

-- RLS有効化
ALTER TABLE email_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE email_stats ENABLE ROW LEVEL SECURITY;

-- RLSポリシー
CREATE POLICY "select_email_history_own" ON email_history
  FOR SELECT USING ((select auth.uid()) = user_id);

CREATE POLICY "select_email_templates_own" ON email_templates
  FOR SELECT USING ((select auth.uid()) = user_id);

CREATE POLICY "select_email_stats_own" ON email_stats
  FOR SELECT USING ((select auth.uid()) = user_id);

-- 更新用ポリシー（エッジファンクション用）
CREATE POLICY "update_email_history_service" ON email_history
  FOR UPDATE USING (true);

CREATE POLICY "update_email_templates_service" ON email_templates
  FOR UPDATE USING (true);

CREATE POLICY "update_email_stats_service" ON email_stats
  FOR UPDATE USING (true);

-- 挿入用ポリシー（エッジファンクション用）
CREATE POLICY "insert_email_history_service" ON email_history
  FOR INSERT WITH CHECK (true);

CREATE POLICY "insert_email_templates_service" ON email_templates
  FOR INSERT WITH CHECK (true);

CREATE POLICY "insert_email_stats_service" ON email_stats
  FOR INSERT WITH CHECK (true);
