import { useState, useEffect, useCallback } from 'react';
import { PublicGalleryService } from '../services/publicGallery.service';
import type { PublicImage } from '../data/mockData';

interface UsePublicGalleryOptions {
  useMockData?: boolean;
  limit?: number;
  userId?: string;
}

export const usePublicGallery = ({ 
  useMockData = false, 
  limit = 20,
  userId 
}: UsePublicGalleryOptions = {}) => {
  const [images, setImages] = useState<PublicImage[]>([]);
  const [featuredImages, setFeaturedImages] = useState<PublicImage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [offset, setOffset] = useState(0);

  // モックデータをインポート（遅延読み込み）
  const loadMockData = useCallback(async () => {
    const { mockPublicImages } = await import('../data/mockData');
    const allImages = mockPublicImages;
    const featured = allImages.filter(img => img.featured);
    const regular = allImages.filter(img => !img.featured);
    
    setImages(regular);
    setFeaturedImages(featured);
    setLoading(false);
  }, []);

  // 実データを読み込み
  const loadRealData = useCallback(async (reset = false) => {
    try {
      setLoading(true);
      setError(null);

      const currentOffset = reset ? 0 : offset;
      
      const [regularImages, featured] = await Promise.all([
        PublicGalleryService.getPublicImages(limit, currentOffset),
        PublicGalleryService.getFeaturedImages(4)
      ]);

      if (reset) {
        setImages(regularImages);
        setOffset(limit);
      } else {
        setImages(prev => [...prev, ...regularImages]);
        setOffset(prev => prev + limit);
      }

      setFeaturedImages(featured);
      setHasMore(regularImages.length === limit);

      // ユーザーのいいね状態を取得
      if (userId && regularImages.length > 0) {
        const imageIds = regularImages.map(img => img.id);
        const likedIds = await PublicGalleryService.getUserLikes(userId, imageIds);
        
        setImages(prev => prev.map(img => ({
          ...img,
          isLiked: likedIds.includes(img.id)
        })));
      }

    } catch (err) {
      console.error('Error loading public gallery data:', err);
      setError('データの読み込みに失敗しました');
    } finally {
      setLoading(false);
    }
  }, [limit, offset, userId]);

  // 初期読み込み
  useEffect(() => {
    if (useMockData) {
      loadMockData();
    } else {
      loadRealData(true);
    }
  }, [useMockData, loadMockData, loadRealData]);

  // いいねの切り替え
  const toggleLike = useCallback(async (imageId: string) => {
    if (useMockData || !userId) {
      // モックデータの場合はローカル状態のみ更新
      setImages(prev => prev.map(img => 
        img.id === imageId 
          ? { 
              ...img, 
              isLiked: !img.isLiked,
              likes: img.isLiked ? img.likes - 1 : img.likes + 1
            } 
          : img
      ));
      setFeaturedImages(prev => prev.map(img => 
        img.id === imageId 
          ? { 
              ...img, 
              isLiked: !img.isLiked,
              likes: img.isLiked ? img.likes - 1 : img.likes + 1
            } 
          : img
      ));
      return;
    }

    try {
      const isLiked = await PublicGalleryService.toggleLike(imageId, userId);
      
      setImages(prev => prev.map(img => 
        img.id === imageId 
          ? { 
              ...img, 
              isLiked,
              likes: isLiked ? img.likes + 1 : img.likes - 1
            } 
          : img
      ));
      
      setFeaturedImages(prev => prev.map(img => 
        img.id === imageId 
          ? { 
              ...img, 
              isLiked,
              likes: isLiked ? img.likes + 1 : img.likes - 1
            } 
          : img
      ));
    } catch (err) {
      console.error('Error toggling like:', err);
      setError('いいねの更新に失敗しました');
    }
  }, [useMockData, userId]);

  // 画像を検索
  const searchImages = useCallback(async (query: string) => {
    if (useMockData) {
      // モックデータの場合はローカル検索
      const { mockPublicImages } = await import('../data/mockData');
      const filtered = mockPublicImages.filter(img => 
        img.prompt.toLowerCase().includes(query.toLowerCase()) ||
        img.author.name.toLowerCase().includes(query.toLowerCase())
      );
      setImages(filtered);
      return;
    }

    try {
      setLoading(true);
      const results = await PublicGalleryService.searchImages(query, limit);
      setImages(results);
      setHasMore(results.length === limit);
    } catch (err) {
      console.error('Error searching images:', err);
      setError('検索に失敗しました');
    } finally {
      setLoading(false);
    }
  }, [useMockData, limit]);

  // さらに読み込み
  const loadMore = useCallback(() => {
    if (!loading && hasMore && !useMockData) {
      loadRealData(false);
    }
  }, [loading, hasMore, useMockData, loadRealData]);

  // リフレッシュ
  const refresh = useCallback(() => {
    if (useMockData) {
      loadMockData();
    } else {
      loadRealData(true);
    }
  }, [useMockData, loadMockData, loadRealData]);

  return {
    images,
    featuredImages,
    loading,
    error,
    hasMore,
    toggleLike,
    searchImages,
    loadMore,
    refresh
  };
};
