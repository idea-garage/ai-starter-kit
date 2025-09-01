import { supabase } from '../../base/services/sugoude-supabase.service';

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
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
  userId: string;
}

export class StorageService {
  private static readonly BUCKET_NAME = 'bananano';

  /**
   * 画像をSupabaseストレージにアップロード
   */
  static async uploadImage(
    userId: string, 
    imageData: string, 
    filename?: string
  ): Promise<UploadResponse> {
    try {
      // Base64データをBlobに変換
      const base64Data = imageData.replace(/^data:image\/[^;]+;base64,/, '');
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/png' });

      // ファイルパス: userId/timestamp-filename.png
      const timestamp = Date.now();
      const fileName = filename || `generated-${timestamp}.png`;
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

  /**
   * 画像メタデータをデータベースに保存
   */
  static async saveImageMetadata(imageData: GeneratedImageData): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('bananano_generation')
        .insert({
          id: imageData.id,
          user_id: imageData.userId,
          url: imageData.url,
          prompt: imageData.prompt,
          is_liked: imageData.isLiked,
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
   * 画像メタデータを削除
   */
  static async deleteImageMetadata(imageId: string): Promise<{ success: boolean; error?: string }> {
    try {
      const { error } = await supabase
        .from('bananano_generation')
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
   * ユーザーの画像メタデータを取得
   */
  static async getUserImageMetadata(userId: string): Promise<{ success: boolean; images?: GeneratedImageData[]; error?: string }> {
    try {
      const { data, error } = await supabase
        .from('bananano_generation')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) {
        return {
          success: false,
          error: error.message
        };
      }

      const images = data?.map(item => ({
        id: item.id,
        url: item.url,
        prompt: item.prompt,
        timestamp: new Date(item.created_at),
        isLiked: item.is_liked,
        visibility: item.visibility as "private" | "community" | "public",
        userId: item.user_id
      })) || [];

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
}

export default StorageService;
