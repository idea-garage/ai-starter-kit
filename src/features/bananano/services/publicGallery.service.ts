/**
 * 公開ギャラリーサービス
 * ユーザーシェア画像とモック画像を管理
 */

import { supabase } from '@/integrations/supabase/client';
import { mockPublicImages, type PublicImage } from '../data/mockData';
import { getPublicGalleryConfig } from '@/config/app';

export interface UserSharedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  likes: number;
  isLiked: boolean;
  author: {
    name: string;
    avatar?: string;
  };
  featured?: boolean;
}

export class PublicGalleryService {
  /**
   * ユーザーがシェアした公開画像を取得
   */
  static async getUserSharedImages(currentUserId?: string): Promise<{ success: boolean; images?: UserSharedImage[]; error?: string }> {
    try {
      // 公開画像を取得
      const { data: imagesData, error: imagesError } = await supabase
        .from('fb_image_generations')
        .select(`
          id,
          url,
          prompt,
          created_at,
          visibility,
          user_id,
          likes_count
        `)
        .eq('visibility', 'public')
        .order('created_at', { ascending: false })
        .limit(50);

      if (imagesError) {
        return {
          success: false,
          error: imagesError.message
        };
      }

      if (!imagesData || imagesData.length === 0) {
        return {
          success: true,
          images: []
        };
      }

      // 現在のユーザーのいいね状態を取得
      let userLikedImageIds: Set<string> = new Set();
      if (currentUserId) {
        const { data: userLikes } = await supabase
          .from('fb_image_likes')
          .select('image_id')
          .eq('user_id', currentUserId)
          .in('image_id', imagesData.map((item: any) => item.id));
        
        userLikedImageIds = new Set(userLikes?.map((like: any) => like.image_id) || []);
      }

      // データを変換（likes_countを直接使用）
      const images: UserSharedImage[] = imagesData.map((item: any) => {
        const likes = item.likes_count || 0;
        const isRecent = new Date(item.created_at) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // 7日以内
        const isFeatured = likes >= 5 || isRecent; // いいね5以上または7日以内の新作
        
        return {
          id: item.id,
          url: item.url,
          prompt: item.prompt,
          timestamp: new Date(item.created_at),
          likes,
          isLiked: userLikedImageIds.has(item.id),
          author: {
            name: 'ユーザー', // TODO: 実際のユーザー名を取得
            avatar: '👤'
          },
          featured: isFeatured
        };
      });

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
   * モック画像を取得（別コンポーネント用）
   */
  static getMockImages(): PublicImage[] {
    return mockPublicImages;
  }

  /**
   * 全ての公開画像を取得（ユーザーシェア + モック）
   */
  static async getAllPublicImages(): Promise<{ success: boolean; images?: PublicImage[]; error?: string }> {
    try {
      const [userImagesResult, mockImages] = await Promise.all([
        this.getUserSharedImages(),
        Promise.resolve(this.getMockImages())
      ]);

      if (!userImagesResult.success) {
        return {
          success: false,
          error: userImagesResult.error
        };
      }

      // ユーザーシェア画像を上部、モック画像を下部に配置
      const allImages = [
        ...(userImagesResult.images || []),
        ...mockImages
      ];

      return {
        success: true,
        images: allImages
      };
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * 画像をお気に入りに追加/削除
   */
  static async toggleImageLike(imageId: string, userId: string): Promise<{ success: boolean; isLiked?: boolean; error?: string }> {
    try {
      // 現在のお気に入り状態を確認
      const { data: existingLikes, error: checkError } = await supabase
        .from('fb_image_likes')
        .select('*')
        .eq('image_id', imageId)
        .eq('user_id', userId);

      if (checkError) {
        return {
          success: false,
          error: checkError.message
        };
      }

      const isCurrentlyLiked = existingLikes && existingLikes.length > 0;

      if (isCurrentlyLiked) {
        // お気に入りを削除
        const { error: deleteError } = await supabase
          .from('fb_image_likes')
          .delete()
          .eq('image_id', imageId)
          .eq('user_id', userId);

        if (deleteError) {
          return {
            success: false,
            error: deleteError.message
          };
        }

        return {
          success: true,
          isLiked: false
        };
      } else {
        // お気に入りを追加
        const { error: insertError } = await supabase
          .from('fb_image_likes')
          .insert({
            image_id: imageId,
            user_id: userId
          });

        if (insertError) {
          return {
            success: false,
            error: insertError.message
          };
        }

        return {
          success: true,
          isLiked: true
        };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }
}