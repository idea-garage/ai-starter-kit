-- Resendメール送信プラグイン用テーブル

-- 通知テーブル（メール送信キュー用）
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  type TEXT NOT NULL DEFAULT 'email',
  resend_email_id TEXT UNIQUE,
  recipient_email TEXT NOT NULL,
  recipient_name TEXT,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  email_type TEXT NOT NULL CHECK (email_type IN ('text', 'html', 'template')),
  status TEXT NOT NULL CHECK (status IN ('pending', 'processing', 'sent', 'delivered', 'bounced', 'failed', 'retry')),
  priority TEXT DEFAULT 'normal' CHECK (priority IN ('low', 'normal', 'high')),
  template_id TEXT,
  variables JSONB DEFAULT '{}',
  metadata JSONB DEFAULT '{}',
  -- リトライ機能
  retry_count INTEGER DEFAULT 0,
  max_retries INTEGER DEFAULT 3,
  retry_at TIMESTAMP WITH TIME ZONE,
  -- レートリミット機能
  rate_limit_key TEXT, -- ユーザーID + 時間枠
  -- 送信タイムスタンプ
  sent_at TIMESTAMP WITH TIME ZONE,
  delivered_at TIMESTAMP WITH TIME ZONE,
  bounced_at TIMESTAMP WITH TIME ZONE,
  error_message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- user_settingsテーブルにメール設定カラムを追加
ALTER TABLE user_settings 
ADD COLUMN IF NOT EXISTS email_from_name TEXT,
ADD COLUMN IF NOT EXISTS email_from_domain TEXT,
ADD COLUMN IF NOT EXISTS email_reply_to TEXT;

-- インデックス作成（送信キュー用）
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_type ON notifications(type);
CREATE INDEX IF NOT EXISTS idx_notifications_status ON notifications(status);
CREATE INDEX IF NOT EXISTS idx_notifications_priority ON notifications(priority);
CREATE INDEX IF NOT EXISTS idx_notifications_retry_at ON notifications(retry_at);
CREATE INDEX IF NOT EXISTS idx_notifications_rate_limit_key ON notifications(rate_limit_key);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_recipient_email ON notifications(recipient_email);

-- RLS有効化
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- RLSポリシー
CREATE POLICY "select_notifications_own" ON notifications
  FOR SELECT USING ((select auth.uid()) = user_id);

-- 更新用ポリシー（エッジファンクション用）
CREATE POLICY "update_notifications_service" ON notifications
  FOR UPDATE USING (true);

-- 挿入用ポリシー（エッジファンクション用）
CREATE POLICY "insert_notifications_service" ON notifications
  FOR INSERT WITH CHECK (true);
