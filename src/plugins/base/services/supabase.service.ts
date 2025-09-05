import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

/**
 * ベースプラグイン - Supabase関連サービス
 * 全プラグインで使用するSupabaseクライアントと型を提供
 */

// Supabase関連のエクスポート
export { supabase };
export type { Tables, TablesInsert, TablesUpdate };

export default { supabase };
