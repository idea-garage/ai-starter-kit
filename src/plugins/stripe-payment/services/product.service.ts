/**
 * 商品サービス
 * エッジファンクションとの通信を担当
 */

import { ProductInfo } from '../types.ts';

export class ProductService {
  private baseUrl: string;

  constructor(baseUrl: string = '') {
    this.baseUrl = baseUrl;
  }

  /**
   * 商品一覧を取得
   */
  async getProducts(supabaseClient: any): Promise<ProductInfo[]> {
    try {
      const { data, error } = await supabaseClient
        .from('products')
        .select('*')
        .order('created_at', { ascending: true });

      if (error) {
        throw new Error(error.message);
      }

      return data || [];

    } catch (error) {
      console.error('商品一覧取得エラー:', error);
      return [];
    }
  }

  /**
   * 商品詳細を取得
   */
  async getProduct(productId: string, supabaseClient: any): Promise<ProductInfo | null> {
    try {
      const { data, error } = await supabaseClient
        .from('products')
        .select('*')
        .eq('id', productId)
        .single();

      if (error) {
        throw new Error(error.message);
      }

      return data || null;

    } catch (error) {
      console.error('商品詳細取得エラー:', error);
      return null;
    }
  }

}
