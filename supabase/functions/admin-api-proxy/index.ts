import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { corsHeaders, createCorsResponse, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts';
import { supabaseService, isAppAdmin } from '../_shared/supabase.ts';

const SUPABASE_PROJECT_ID = Deno.env.get('SB_PROJECT_ID');
const SUPABASE_ADMIN_PAT = Deno.env.get('SB_ADMIN_PAT');

console.log('SUPABASE_PROJECT_ID:', SUPABASE_PROJECT_ID);
console.log('SUPABASE_ADMIN_PAT:', SUPABASE_ADMIN_PAT ? 'SET' : 'NOT SET');

serve(async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return createCorsResponse('ok');
  }

  if (req.method !== 'POST') {
    return createErrorResponse('Method not allowed', 405);
  }
console.log('isAppAdmin:', await isAppAdmin(req));
console.log('req:', req);
  try {
    // 管理者権限チェック
    if (!await isAppAdmin(req)) {
      return createErrorResponse('管理者権限が必要です', 403);
    }

    // リクエストボディを取得
    const body = await req.json();
    const { endpoint, method = 'GET', body: requestBody } = body;

    if (!endpoint) {
      return createErrorResponse('Endpoint parameter required', 400);
    }

    // SQLクエリを実行する共通関数
    const executeSqlQuery = async (query: string) => {
      const managementApiUrl = `https://api.supabase.com/v1/projects/${SUPABASE_PROJECT_ID}/database/query`;
      const headers = {
        'Authorization': `Bearer ${SUPABASE_ADMIN_PAT}`,
        'Content-Type': 'application/json',
      };
      
      const sqlQuery = { query };
      
      const response = await fetch(managementApiUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify(sqlQuery),
      });
      
      return response;
    };

    // エンドポイントに応じてSQLクエリを生成
    let sqlQuery: string | null = null;
    
    if (endpoint === 'tables') {
      sqlQuery = `
        SELECT 
          table_name,
          table_type,
          table_schema
        FROM information_schema.tables 
        WHERE table_schema = 'public'
        ORDER BY table_name;
      `;
    } else if (endpoint.startsWith('tables/')) {
      const tableName = endpoint.replace('tables/', '');
      sqlQuery = `
        SELECT 
          column_name,
          data_type,
          is_nullable,
          column_default,
          character_maximum_length
        FROM information_schema.columns 
        WHERE table_name = '${tableName}' 
        AND table_schema = 'public'
        ORDER BY ordinal_position;
      `;
    } else if (endpoint === 'rls-policies') {
      sqlQuery = `
        SELECT 
          schemaname,
          tablename,
          policyname,
          permissive,
          roles,
          cmd,
          qual,
          with_check
        FROM pg_policies
        ORDER BY schemaname, tablename, policyname;
      `;
    } else if (endpoint === 'storage-buckets') {
      // Supabase Management APIのstorage/bucketsエンドポイントを使用
      sqlQuery = null; // SQLクエリではなく、Management APIを直接呼び出す
    } else if (endpoint === 'indexes') {
      sqlQuery = `
        SELECT 
          schemaname,
          tablename,
          indexname,
          indexdef,
          pg_size_pretty(pg_relation_size(indexrelid)) as indexsize
        FROM pg_indexes
        WHERE schemaname = 'public'
        ORDER BY schemaname, tablename, indexname;
      `;
    } else if (endpoint === 'error-logs') {
      sqlQuery = `
        SELECT 
          id,
          timestamp,
          level,
          message,
          source,
          metadata,
          user_id,
          session_id
        FROM system_logs
        ORDER BY timestamp DESC
        LIMIT 100;
      `;
    } else if (endpoint === 'log-stats') {
      sqlQuery = `
        SELECT 
          level,
          COUNT(*) as count,
          DATE(timestamp) as date
        FROM system_logs
        WHERE timestamp >= NOW() - INTERVAL '7 days'
        GROUP BY level, DATE(timestamp)
        ORDER BY date DESC, level;
      `;
    }

    let response: Response;
    
    if (sqlQuery) {
      // SQLクエリを実行
      response = await executeSqlQuery(sqlQuery);
    } else {
      // その他のエンドポイント（Management APIを直接呼び出し）
      let managementApiUrl;
      
      if (endpoint === 'storage-buckets') {
        // Storage bucketsの場合は専用のエンドポイントを使用
        managementApiUrl = `https://api.supabase.com/v1/projects/${SUPABASE_PROJECT_ID}/storage/buckets`;
      } else {
        // その他のエンドポイント
        managementApiUrl = `https://api.supabase.com/v1/projects/${SUPABASE_PROJECT_ID}/${endpoint}`;
      }
      
      const headers = {
        'Authorization': `Bearer ${SUPABASE_ADMIN_PAT}`,
        'Content-Type': 'application/json',
      };
      
      response = await fetch(managementApiUrl, {
        method,
        headers,
        body: requestBody ? JSON.stringify(requestBody) : undefined,
      });
    }

    const responseData = await response.text();
    
    console.log('Success: admin-api-proxy');
    return createCorsResponse(
      responseData,
      response.status,
      { 'Content-Type': 'application/json' }
    );

  } catch (error: any) {
    console.error('Error in admin-api-proxy:', error);
    return createErrorResponse(
      error.message || 'Internal server error',
      500
    );
  }
});
