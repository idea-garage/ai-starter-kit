import { supabase } from '../../base/services/supabase.service';
import { FileConversionService } from './file-conversion.service';
import { generateFilename } from '../../../config/app';

// 生成モードの型定義
export type GenerationMode = 'text2image' | 'image2image' | 'style_transfer' | 'image_fusion' | 'universal_tool';

// テーブル行の型定義
interface ImageGenerationRow {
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

interface UploadResponse {
  success: boolean;
  url?: string;
  path?: string;
  error?: string;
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

export class StorageService {
  // プラグイン固有の設定 - 一括置換で変更可能
  private static readonly BUCKET_NAME = 'fb-image-generation';

  /**
   * 画像をSupabaseストレージにアップロード
   */
  static async uploadImage(
    userId: string, 
    imageData: string, 
    filename?: string
  ): Promise<UploadResponse> {
    try {
      // サービスを使用してBase64データをBlobに変換
      const file = FileConversionService.imageUrlToFile(imageData, 'temp-image.png');
      const blob = new Blob([await file.arrayBuffer()], { type: 'image/png' });

      // ファイルパス: userId/timestamp-filename.png
      const timestamp = Date.now();
      const fileName = filename || generateFilename(timestamp);
      const filePath = `${userId}/${fileName}`;

      const { data, error } = await supabase.storage
        .from(this.BUCKET_NAME)
        .upload(filePath, blob, {
          cacheControl: '3600',
          upsert: false
        });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      // 公開URLを取得
      const { data: urlData } = supabase.storage
        .from(this.BUCKET_NAME)
        .getPublicUrl(filePath);

      return {
        success: true,
        url: urlData.publicUrl,
        path: filePath
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像を削除
   */
  static async deleteImage(filePath: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase.storage
        .from(this.BUCKET_NAME)
        .remove([filePath]);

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
  static async getUserImages(userId: string): Promise<{ success: boolean; files?: any[]; error?: string }> {
    try {
      const { data, error } = await supabase.storage
        .from(this.BUCKET_NAME)
        .list(userId, {
          limit: 100,
          offset: 0,
          sortBy: { column: 'created_at', order: 'desc' }
        });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      return {
        success: true,
        files: data
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }



}
