/**
 * 画像操作サービス
 * ストレージサービスとメタデータサービスを組み合わせた高レベルな画像操作を提供
 */

import { StorageService } from './storage.service';
import { ImageMetadataService } from './image-metadata.service';
import type { GenerationMode } from './storage.service';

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

export class ImageService {
  /**
   * 画像を生成して保存（ストレージ + メタデータ）
   */
  static async saveGeneratedImage(
    userId: string,
    imageData: string,
    prompt: string,
    options: {
      generationMode: GenerationMode;
      toolName?: string;
      provider: string;
      modelName: string;
      visibility?: "private" | "community" | "public";
      filename?: string;
    }
  ): Promise<{ success: boolean; image?: GeneratedImageData; error?: string }> {
    try {
      // ストレージに画像をアップロード
      const uploadResult = await StorageService.uploadImage(
        userId,
        imageData,
        options.filename
      );

      if (!uploadResult.success || !uploadResult.url) {
        return {
          success: false,
          error: uploadResult.error || '画像のアップロードに失敗しました'
        };
      }

      // メタデータを保存
      const metadataResult = await ImageMetadataService.saveImageMetadata({
        id: crypto.randomUUID(),
        url: uploadResult.url,
        prompt,
        generationMode: options.generationMode,
        toolName: options.toolName,
        provider: options.provider,
        modelName: options.modelName,
        timestamp: new Date(),
        isLiked: false,
        visibility: options.visibility || 'private',
        userId
      });

      if (!metadataResult.success) {
        // メタデータ保存失敗時はストレージからも削除
        await StorageService.deleteImage(uploadResult.path!);
        return {
          success: false,
          error: metadataResult.error || 'メタデータの保存に失敗しました'
        };
      }

      return {
        success: true,
        image: {
          id: crypto.randomUUID(),
          url: uploadResult.url,
          prompt,
          generationMode: options.generationMode,
          toolName: options.toolName,
          provider: options.provider,
          modelName: options.modelName,
          timestamp: new Date(),
          isLiked: false,
          visibility: options.visibility || 'private',
          userId
        }
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像を完全に削除（ストレージ + メタデータ）
   */
  static async deleteImage(imageId: string, userId: string): Promise<{ success: boolean; error?: string }> {
    try {
      // メタデータから画像情報を取得
      const metadataResult = await ImageMetadataService.getImageMetadata(imageId);
      if (!metadataResult.success || !metadataResult.image) {
        return {
          success: false,
          error: '画像が見つかりません'
        };
      }

      const image = metadataResult.image;

      // ストレージから画像ファイルを削除
      if (image.url.includes('supabase.co')) {
        const urlParts = image.url.split('/');
        const fileName = urlParts[urlParts.length - 1];
        const filePath = `${userId}/${fileName}`;
        
        await StorageService.deleteImage(filePath);
      }

      // メタデータを削除
      const deleteResult = await ImageMetadataService.deleteImageMetadata(imageId);
      if (!deleteResult.success) {
        return {
          success: false,
          error: deleteResult.error || 'メタデータの削除に失敗しました'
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
    return ImageMetadataService.getUserImages(userId, mode);
  }

  /**
   * 画像のお気に入り状態を更新
   */
  static async toggleImageLike(imageId: string, userId: string): Promise<{ success: boolean; isLiked?: boolean; error?: string }> {
    try {
      // 現在のお気に入り状態を取得
      const currentResult = await ImageMetadataService.getImageMetadata(imageId);
      if (!currentResult.success || !currentResult.image) {
        return {
          success: false,
          error: '画像が見つかりません'
        };
      }

      const newLikedState = !currentResult.image.isLiked;

      // お気に入り状態を更新
      const updateResult = await ImageMetadataService.updateImageLike(imageId, userId, newLikedState);
      if (!updateResult.success) {
        return {
          success: false,
          error: updateResult.error || 'お気に入り状態の更新に失敗しました'
        };
      }

      return {
        success: true,
        isLiked: newLikedState
      };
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
    return ImageMetadataService.updateImageVisibility(imageId, visibility);
  }
}
