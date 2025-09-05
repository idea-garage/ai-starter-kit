/**
 * 画像メタデータ管理サービス
 * 画像メタデータ全般（CRUD、お気に入り状態、公開設定）を管理
 */

import { supabase } from '../../base/services/supabase.service';
import type { GenerationMode } from './storage.service';

interface ImageMetadata {
  id: string;
  user_id: string;
  url: string;
  prompt: string;
  generation_mode: GenerationMode;
  tool_name: string | null;
  provider: string;
  model_name: string;
  visibility: "private" | "community" | "public";
  created_at: string;
  updated_at: string;
}

interface GeneratedImageData {
  id: string;
  url: string;
  prompt: string;
  generationMode: GenerationMode;
  toolName?: string;
  provider: string;
  modelName: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
  userId: string;
}

export class ImageMetadataService {
  /**
   * 画像メタデータを保存
   */
  static async saveImageMetadata(imageData: GeneratedImageData): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('fb_image_generations')
        .insert({
          id: imageData.id,
          user_id: imageData.userId,
          url: imageData.url,
          prompt: imageData.prompt,
          generation_mode: imageData.generationMode,
          tool_name: imageData.toolName || null,
          provider: imageData.provider,
          model_name: imageData.modelName,
          visibility: imageData.visibility,
          created_at: imageData.timestamp.toISOString()
        });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像メタデータを取得
   */
  static async getImageMetadata(imageId: string): Promise<{ success: boolean; image?: GeneratedImageData; error?: string }> {
    try {
      const { data, error } = await supabase
        .from('fb_image_generations')
        .select('*')
        .eq('id', imageId)
        .maybeSingle();

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      if (!data) {
        return {
          success: false,
          error: '画像が見つかりません'
        };
      }

      // お気に入り状態を取得
      const { data: likesData } = await supabase
        .from('fb_image_likes')
        .select('image_id')
        .eq('image_id', imageId)
        .eq('user_id', data.user_id);

      const image: GeneratedImageData = {
        id: data.id,
        url: data.url,
        prompt: data.prompt,
        generationMode: data.generation_mode as GenerationMode,
        toolName: data.tool_name,
        provider: data.provider,
        modelName: data.model_name,
        timestamp: new Date(data.created_at),
        isLiked: likesData && likesData.length > 0,
        visibility: data.visibility as "private" | "community" | "public",
        userId: data.user_id
      };

      return {
        success: true,
        image
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像メタデータを削除
   */
  static async deleteImageMetadata(imageId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('fb_image_generations')
        .delete()
        .eq('id', imageId);

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * ユーザーの画像一覧を取得
   */
  static async getUserImages(userId: string, mode?: GenerationMode): Promise<{ success: boolean; images?: GeneratedImageData[]; error?: string }> {
    try {
      // まず画像データを取得
      let query = supabase
        .from('fb_image_generations')
        .select('*')
        .eq('user_id', userId);
      
      if (mode) {
        query = query.eq('generation_mode', mode);
      }
      
      const { data, error } = await query.order('created_at', { ascending: false });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      if (!data || data.length === 0) {
        return {
          success: true,
          images: []
        };
      }

      // 画像IDのリストを取得
      const imageIds = data.map((item: any) => item.id);

      // お気に入り状態を取得
      const { data: likesData } = await supabase
        .from('fb_image_likes')
        .select('image_id')
        .eq('user_id', userId)
        .in('image_id', imageIds);

      const likedImageIds = new Set(likesData?.map((like: any) => like.image_id) || []);

      const images = data.map((item: any) => ({
        id: item.id,
        url: item.url,
        prompt: item.prompt,
        generationMode: item.generation_mode as GenerationMode,
        toolName: item.tool_name,
        provider: item.provider,
        modelName: item.model_name,
        timestamp: new Date(item.created_at),
        isLiked: likedImageIds.has(item.id),
        visibility: item.visibility as "private" | "community" | "public",
        userId: item.user_id
      }));

      return {
        success: true,
        images
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像のお気に入り状態を更新
   */
  static async updateImageLike(imageId: string, userId: string, isLiked: boolean): Promise<{ success: boolean; error?: string }> {
    try {
      if (isLiked) {
        // お気に入りを追加
        const { error } = await supabase
          .from('fb_image_likes')
          .insert({ image_id: imageId, user_id: userId });

        if (error) {
          return {
            success: false,
            error: error.message
          };
        }
      } else {
        // お気に入りを削除
        const { error } = await supabase
          .from('fb_image_likes')
          .delete()
          .eq('image_id', imageId)
          .eq('user_id', userId);

        if (error) {
          return {
            success: false,
            error: error.message
          };
        }
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像の公開設定を更新
   */
  static async updateImageVisibility(imageId: string, visibility: "private" | "community" | "public"): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('fb_image_generations')
        .update({ visibility })
        .eq('id', imageId);

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 複数の画像メタデータを一括更新
   */
  static async updateMultipleImages(
    userId: string,
    updates: Array<{
      imageId: string;
      isLiked?: boolean;
      visibility?: "private" | "community" | "public";
    }>
  ): Promise<{ success: boolean; error?: string }> {
    try {
      const promises = updates.map(async update => {
        const results = [];
        
        if (update.isLiked !== undefined) {
          const likeResult = await this.updateImageLike(update.imageId, userId, update.isLiked);
          results.push(likeResult);
        }
        
        if (update.visibility !== undefined) {
          const visibilityResult = await this.updateImageVisibility(update.imageId, update.visibility);
          results.push(visibilityResult);
        }
        
        return results;
      });

      const allResults = await Promise.all(promises);
      const flatResults = allResults.flat();
      
      // エラーがあるかチェック
      const hasError = flatResults.some(result => !result.success);
      if (hasError) {
        return {
          success: false,
          error: '一部の更新に失敗しました'
        };
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
}
