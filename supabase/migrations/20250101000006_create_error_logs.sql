-- システムログテーブルを作成
CREATE TABLE IF NOT EXISTS system_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  timestamp TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  level TEXT NOT NULL CHECK (level IN ('error', 'warn', 'info', 'debug')),
  message TEXT NOT NULL,
  source TEXT,
  metadata JSONB,
  user_id UUID REFERENCES auth.users(id),
  session_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- インデックスを作成
CREATE INDEX IF NOT EXISTS idx_system_logs_timestamp ON system_logs(timestamp DESC);
CREATE INDEX IF NOT EXISTS idx_system_logs_level ON system_logs(level);
CREATE INDEX IF NOT EXISTS idx_system_logs_user_id ON system_logs(user_id);

-- RLSを有効化
ALTER TABLE system_logs ENABLE ROW LEVEL SECURITY;

-- 管理者のみアクセス可能
CREATE POLICY "Admin can view all system logs" ON system_logs
  FOR SELECT USING (auth.jwt() ->> 'role' = 'authenticated' AND EXISTS (
    SELECT 1 FROM user_settings 
    WHERE user_id = auth.uid() AND is_admin = true
  ));

-- 全ユーザーがログを挿入可能（システムログ記録用）
CREATE POLICY "Users can insert system logs" ON system_logs
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- サンプルデータを挿入（テスト用）
INSERT INTO system_logs (level, message, source, metadata) VALUES
  ('error', 'Database connection failed', 'database', '{"retry_count": 3}'),
  ('warn', 'Slow query detected', 'query', '{"duration": 5000}'),
  ('info', 'User login successful', 'auth', '{"user_id": "sample"}'),
  ('debug', 'Cache miss', 'cache', '{"key": "user:123"}'),
  ('info', 'Admin panel accessed', 'admin', '{"page": "tables"}'),
  ('warn', 'High memory usage', 'system', '{"usage": "85%"}');
