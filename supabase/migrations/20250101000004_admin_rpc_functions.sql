-- 管理画面用のRPC関数を作成
-- このファイルは supabase/functions/_shared/admin-rpc-functions.sql の内容を含みます

-- 管理用スキーマを作成
CREATE SCHEMA IF NOT EXISTS admin;

-- 管理スキーマ用の権限設定
GRANT USAGE ON SCHEMA admin TO authenticated;
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA admin TO authenticated;

-- アプリ管理者チェック関数（publicスキーマ）
CREATE OR REPLACE FUNCTION public.is_app_admin()
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- 現在のユーザーがアプリ管理者かチェック
  -- 実際の実装では、ユーザーのロールや権限を確認
  RETURN EXISTS (
    SELECT 1 
    FROM auth.users u
    JOIN public.user_profiles up ON u.id = up.user_id
    WHERE u.id = auth.uid()
    AND up.role = 'admin'
  );
END;
$$;

-- テーブル情報を取得
CREATE OR REPLACE FUNCTION admin.get_tables_info()
RETURNS TABLE (
  table_name text,
  table_type text,
  table_schema text,
  row_count bigint
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- アプリ管理者チェック
  IF NOT public.is_app_admin() THEN
    RAISE EXCEPTION 'Access denied: Admin privileges required';
  END IF;

  RETURN QUERY
  SELECT 
    t.table_name::text,
    t.table_type::text,
    t.table_schema::text,
    COALESCE(s.n_tup_ins - s.n_tup_del, 0) as row_count
  FROM information_schema.tables t
  LEFT JOIN pg_stat_user_tables s ON s.relname = t.table_name
  WHERE t.table_schema = 'public'
  ORDER BY t.table_name;
END;
$$;

-- テーブルのカラム情報を取得
CREATE OR REPLACE FUNCTION admin.get_table_columns(table_name text)
RETURNS TABLE (
  column_name text,
  data_type text,
  is_nullable text,
  column_default text,
  character_maximum_length integer
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- アプリ管理者チェック
  IF NOT public.is_app_admin() THEN
    RAISE EXCEPTION 'Access denied: Admin privileges required';
  END IF;

  RETURN QUERY
  SELECT 
    c.column_name::text,
    c.data_type::text,
    c.is_nullable::text,
    c.column_default::text,
    c.character_maximum_length::integer
  FROM information_schema.columns c
  WHERE c.table_name = $1
    AND c.table_schema = 'public'
  ORDER BY c.ordinal_position;
END;
$$;

-- RLSポリシー情報を取得
CREATE OR REPLACE FUNCTION admin.get_rls_policies()
RETURNS TABLE (
  schemaname text,
  tablename text,
  policyname text,
  permissive text,
  roles text[],
  cmd text,
  qual text,
  with_check text
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    p.schemaname::text,
    p.tablename::text,
    p.policyname::text,
    p.permissive::text,
    p.roles::text[],
    p.cmd::text,
    p.qual::text,
    p.with_check::text
  FROM pg_policies p
  WHERE p.schemaname = 'public'
  ORDER BY p.tablename, p.policyname;
END;
$$;

-- RPC関数情報を取得
CREATE OR REPLACE FUNCTION admin.get_rpc_functions()
RETURNS TABLE (
  routine_name text,
  routine_type text,
  data_type text,
  routine_definition text,
  specific_name text
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    r.routine_name::text,
    r.routine_type::text,
    r.data_type::text,
    r.routine_definition::text,
    r.specific_name::text
  FROM information_schema.routines r
  WHERE r.routine_schema = 'public'
    AND r.routine_type IN ('FUNCTION', 'PROCEDURE')
  ORDER BY r.routine_name;
END;
$$;

-- Cronジョブ情報を取得
CREATE OR REPLACE FUNCTION admin.get_cron_jobs()
RETURNS TABLE (
  jobid integer,
  schedule text,
  command text,
  nodename text,
  nodeport integer,
  database text,
  username text,
  active boolean,
  jobname text,
  description text
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- pg_cron拡張が有効な場合のみ実行
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    RETURN QUERY
    SELECT 
      j.jobid,
      j.schedule::text,
      j.command::text,
      j.nodename::text,
      j.nodeport,
      j.database::text,
      j.username::text,
      j.active,
      j.jobname::text,
      j.description::text
    FROM cron.job j
    ORDER BY j.jobid;
  ELSE
    -- pg_cronが無効な場合は空の結果を返す
    RETURN;
  END IF;
END;
$$;

-- Cronジョブの状態を切り替え
CREATE OR REPLACE FUNCTION admin.toggle_cron_job(job_id integer, active boolean)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    UPDATE cron.job SET active = $2 WHERE jobid = $1;
    RETURN FOUND;
  ELSE
    RETURN false;
  END IF;
END;
$$;

-- Cronジョブを削除
CREATE OR REPLACE FUNCTION admin.delete_cron_job(job_id integer)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  IF EXISTS (SELECT 1 FROM pg_extension WHERE extname = 'pg_cron') THEN
    DELETE FROM cron.job WHERE jobid = $1;
    RETURN FOUND;
  ELSE
    RETURN false;
  END IF;
END;
$$;

-- インデックス情報を取得
CREATE OR REPLACE FUNCTION admin.get_indexes_info()
RETURNS TABLE (
  indexname text,
  tablename text,
  indexdef text,
  indexsize text,
  indexscantype text,
  is_unique boolean,
  is_primary boolean,
  is_partial boolean,
  is_immediate boolean,
  is_clustered boolean
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    i.indexname::text,
    i.tablename::text,
    i.indexdef::text,
    pg_size_pretty(pg_relation_size(i.indexname::regclass))::text as indexsize,
    'btree'::text as indexscantype, -- デフォルト
    i.indisunique as is_unique,
    i.indisprimary as is_primary,
    i.indispartial as is_partial,
    i.indimmediate as is_immediate,
    false as is_clustered -- デフォルト
  FROM pg_indexes i
  JOIN pg_class c ON c.relname = i.indexname
  WHERE i.schemaname = 'public'
  ORDER BY i.tablename, i.indexname;
END;
$$;

-- ストレージバケット情報を取得
CREATE OR REPLACE FUNCTION admin.get_storage_buckets()
RETURNS TABLE (
  id text,
  name text,
  owner text,
  created_at timestamptz,
  updated_at timestamptz,
  public boolean,
  file_size_limit bigint,
  allowed_mime_types text[]
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    b.id::text,
    b.name::text,
    b.owner::text,
    b.created_at,
    b.updated_at,
    b.public,
    b.file_size_limit,
    b.allowed_mime_types
  FROM storage.buckets b
  ORDER BY b.name;
END;
$$;

-- エラーログテーブルを作成（存在しない場合）
CREATE TABLE IF NOT EXISTS admin.error_logs (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  timestamp timestamptz DEFAULT NOW(),
  level text NOT NULL CHECK (level IN ('error', 'warn', 'info', 'debug')),
  message text NOT NULL,
  source text,
  user_id uuid REFERENCES auth.users(id),
  session_id text,
  metadata jsonb,
  stack_trace text
);

-- エラーログを取得
CREATE OR REPLACE FUNCTION admin.get_error_logs(limit_count integer DEFAULT 100)
RETURNS TABLE (
  id text,
  timestamp timestamptz,
  level text,
  message text,
  source text,
  user_id text,
  session_id text,
  metadata jsonb,
  stack_trace text
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    el.id::text,
    el.timestamp,
    el.level::text,
    el.message::text,
    el.source::text,
    el.user_id::text,
    el.session_id::text,
    el.metadata,
    el.stack_trace::text
  FROM admin.error_logs el
  ORDER BY el.timestamp DESC
  LIMIT $1;
END;
$$;

-- ログ統計を取得
CREATE OR REPLACE FUNCTION admin.get_log_stats()
RETURNS TABLE (
  total_errors bigint,
  errors_today bigint,
  errors_this_week bigint,
  top_errors jsonb
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    COUNT(*) as total_errors,
    COUNT(*) FILTER (WHERE timestamp >= CURRENT_DATE) as errors_today,
    COUNT(*) FILTER (WHERE timestamp >= CURRENT_DATE - INTERVAL '7 days') as errors_this_week,
    (
      SELECT jsonb_agg(
        jsonb_build_object(
          'message', message,
          'count', count
        )
      )
      FROM (
        SELECT message, COUNT(*) as count
        FROM admin.error_logs
        WHERE level = 'error'
        GROUP BY message
        ORDER BY count DESC
        LIMIT 5
      ) top_errors
    ) as top_errors
  FROM admin.error_logs;
END;
$$;

-- エッジファンクション情報を取得（モック）
CREATE OR REPLACE FUNCTION admin.get_edge_functions()
RETURNS TABLE (
  id text,
  name text,
  status text,
  created_at timestamptz,
  updated_at timestamptz,
  version integer,
  import_map boolean,
  verify_jwt boolean,
  deployment_id text,
  project_id text
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- 実際のエッジファンクション情報はSupabaseの管理APIから取得する必要があります
  -- ここではモックデータを返します
  RETURN QUERY
  SELECT 
    'func-1'::text as id,
    'hello-world'::text as name,
    'active'::text as status,
    NOW() as created_at,
    NOW() as updated_at,
    1::integer as version,
    true as import_map,
    true as verify_jwt,
    'deploy-1'::text as deployment_id,
    'project-1'::text as project_id
  UNION ALL
  SELECT 
    'func-2'::text as id,
    'email-handler'::text as name,
    'active'::text as status,
    NOW() as created_at,
    NOW() as updated_at,
    2::integer as version,
    false as import_map,
    true as verify_jwt,
    'deploy-2'::text as deployment_id,
    'project-1'::text as project_id;
END;
$$;

-- ファンクションログを取得（モック）
CREATE OR REPLACE FUNCTION admin.get_function_logs(function_id text)
RETURNS TABLE (
  id text,
  function_id text,
  timestamp timestamptz,
  level text,
  message text,
  metadata jsonb
) 
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- 実際のファンクションログはSupabaseの管理APIから取得する必要があります
  -- ここではモックデータを返します
  RETURN QUERY
  SELECT 
    'log-1'::text as id,
    $1 as function_id,
    NOW() as timestamp,
    'info'::text as level,
    'Function executed successfully'::text as message,
    '{"duration": 150, "memory": "128MB"}'::jsonb as metadata
  UNION ALL
  SELECT 
    'log-2'::text as id,
    $1 as function_id,
    NOW() - INTERVAL '1 hour' as timestamp,
    'error'::text as level,
    'Function failed with error'::text as message,
    '{"error": "Connection timeout"}'::jsonb as metadata;
END;
$$;
