-- Resend Email Handler用テーブル

-- 1. 通知テーブル（メール送信キュー）
CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  to_user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  html_body TEXT,
  is_sent BOOLEAN DEFAULT false,
  sent_at TIMESTAMP WITH TIME ZONE,
  to_admin BOOLEAN DEFAULT false,
  scheduled_send_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. インデックス作成
CREATE INDEX IF NOT EXISTS idx_notifications_to_user_id ON notifications(to_user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_sent ON notifications(is_sent);
CREATE INDEX IF NOT EXISTS idx_notifications_created_at ON notifications(created_at);

-- 3. RLS有効化
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- 4. RLSポリシー
CREATE POLICY "select_notifications_own" ON notifications
  FOR SELECT USING (auth.uid() = to_user_id);

CREATE POLICY "service_access_notifications" ON notifications
  FOR ALL USING (true);

-- 5. トリガー
CREATE TRIGGER update_notifications_updated_at
  BEFORE UPDATE ON notifications
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
