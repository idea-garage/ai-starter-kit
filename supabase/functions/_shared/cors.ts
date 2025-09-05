/**
 * CORS設定
 */

export const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE',
};

// CORS対応レスポンス作成
export function createCorsResponse(
  body: any,
  status: number = 200,
  headers: Record<string, string> = {}
): Response {
  return new Response(
    typeof body === 'string' ? body : JSON.stringify(body),
    {
      status,
      headers: {
        'Content-Type': 'application/json',
        ...corsHeaders,
        ...headers,
      },
    }
  );
}

// エラーレスポンス作成
export function createErrorResponse(
  error: string,
  status: number = 500
): Response {
  return createCorsResponse({ error }, status);
}

// 成功レスポンス作成
export function createSuccessResponse(
  data: any,
  status: number = 200
): Response {
  return createCorsResponse(data, status);
}
