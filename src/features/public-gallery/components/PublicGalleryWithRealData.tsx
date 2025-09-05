import { useState } from "react";
import { Button } from "@/features/shared/ui/button";
import { Card, CardContent } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/features/shared/ui/avatar";
import { Heart, Download, Share2, Shuffle, Crown, Sparkles, TrendingUp, Users, Filter, Maximize, Search, RefreshCw } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import { usePublicGallery } from "../hooks/usePublicGallery";
import type { PublicImage } from "../data/mockData";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface PublicGalleryWithRealDataProps {
  onRemixImage?: (image: GeneratedImage) => void;
  useMockData?: boolean;
  userId?: string;
}

export const PublicGalleryWithRealData = ({ 
  onRemixImage, 
  useMockData = false,
  userId 
}: PublicGalleryWithRealDataProps) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const {
    images,
    featuredImages,
    loading,
    error,
    hasMore,
    toggleLike,
    searchImages,
    loadMore,
    refresh
  } = usePublicGallery({ useMockData, userId });

  const { toast } = useToast();

  const handleToggleLike = (id: string) => {
    toggleLike(id);
  };

  const handleDownload = async (image: PublicImage) => {
    try {
      let imageData: string;
      
      if (image.url.startsWith('data:')) {
        imageData = image.url;
      } else {
        const response = await fetch(image.url);
        const blob = await response.blob();
        imageData = await new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.readAsDataURL(blob);
        });
      }
      
      const link = document.createElement('a');
      link.href = imageData;
      link.download = `bananano-${image.author.name}-${image.id}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      toast({
        title: "ダウンロード完了",
        description: `${image.author.name}さんの作品をダウンロードしました`,
      });
    } catch (error) {
      console.error('Download error:', error);
      toast({
        title: "ダウンロードエラー",
        description: "画像のダウンロードに失敗しました",
        variant: "destructive",
      });
    }
  };

  const handleShare = (image: PublicImage) => {
    toast({
      title: "リンクをコピーしました！",
      description: "作品の共有リンクがクリップボードにコピーされました",
    });
  };

  const handleRemix = (image: PublicImage) => {
    const generatedImage: GeneratedImage = {
      id: image.id,
      url: image.url,
      prompt: image.prompt,
      timestamp: image.timestamp,
      isLiked: image.isLiked,
      visibility: "public"
    };
    
    if (onRemixImage) {
      onRemixImage(generatedImage);
    }
    
    toast({
      title: "リミックスを開始",
      description: "この作品を基にした新しい作品を作成します",
    });
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      refresh();
      return;
    }

    setIsSearching(true);
    await searchImages(searchQuery);
    setIsSearching(false);
  };

  const filteredImages = showLikedOnly 
    ? images.filter(img => img.isLiked)
    : images;

  const totalLikes = images.reduce((sum, img) => sum + img.likes, 0);
  const totalImages = images.length;
  const activeUsers = new Set(images.map(img => img.author.name)).size;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Crown className="w-6 h-6 text-accent" />
          <h2 className="font-bold text-2xl text-accent">コミュニティギャラリー</h2>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          世界中のクリエイターが生み出した素晴らしいAIアート作品
        </p>
        
        {/* 検索バー */}
        <div className="flex gap-2 max-w-md mx-auto">
          <input
            type="text"
            placeholder="作品を検索..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="flex-1 px-3 py-2 bg-white/10 border border-accent/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <Button 
            onClick={handleSearch} 
            disabled={isSearching}
            variant="outline"
            size="sm"
          >
            <Search className="w-4 h-4" />
          </Button>
          <Button 
            onClick={refresh} 
            disabled={loading}
            variant="outline"
            size="sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        <Badge variant="secondary" className="glass-card text-sm px-4 py-2">
          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
          {useMockData ? 'モックデータ表示中' : '実データ表示中'}
        </Badge>
      </div>

      {/* Error State */}
      {error && (
        <div className="text-center py-8">
          <p className="text-red-400 mb-4">{error}</p>
          <Button onClick={refresh} variant="outline">
            再試行
          </Button>
        </div>
      )}

      {/* Featured Gallery */}
      {featuredImages.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-300 flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            注目の作品
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredImages.map(image => (
              <Card key={image.id} className="glass-card border-yellow-500/30 group overflow-hidden">
                <div className="relative aspect-square overflow-hidden">
                  <img 
                    src={image.url} 
                    alt={image.prompt} 
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                  />
                  
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-yellow-500/90 text-yellow-900 border-yellow-400">
                      <Crown className="w-3 h-3 mr-1" />
                      注目
                    </Badge>
                  </div>

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleToggleLike(image.id)}
                      className="opacity-90 hover:opacity-100"
                    >
                      <Heart className={`w-4 h-4 ${image.isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDownload(image)}
                      className="opacity-90 hover:opacity-100"
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleRemix(image)}
                      className="opacity-90 hover:opacity-100"
                    >
                      <Shuffle className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <CardContent className="p-4">
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                    {image.prompt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar className="w-6 h-6">
                        <AvatarFallback className="text-xs">{image.author.avatar}</AvatarFallback>
                      </Avatar>
                      <span className="text-xs font-medium">{image.author.name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Heart className="w-3 h-3" />
                      <span>{image.likes}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Filter Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button
            variant={showLikedOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowLikedOnly(!showLikedOnly)}
            className="flex items-center gap-2"
          >
            <Heart className="w-4 h-4" />
            {showLikedOnly ? 'すべて表示' : 'いいねした作品のみ'}
          </Button>
        </div>
        
        <div className="text-sm text-muted-foreground">
          {filteredImages.length} 作品
        </div>
      </div>

      {/* Main Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredImages.map(image => (
          <Card key={image.id} className="glass-card group overflow-hidden">
            <div className="relative aspect-square overflow-hidden">
              <img 
                src={image.url} 
                alt={image.prompt} 
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
              />
              
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleToggleLike(image.id)}
                  className="opacity-90 hover:opacity-100"
                >
                  <Heart className={`w-4 h-4 ${image.isLiked ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleDownload(image)}
                  className="opacity-90 hover:opacity-100"
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleRemix(image)}
                  className="opacity-90 hover:opacity-100"
                >
                  <Shuffle className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                {image.prompt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="text-xs">{image.author.avatar}</AvatarFallback>
                  </Avatar>
                  <span className="text-xs font-medium">{image.author.name}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Heart className="w-3 h-3" />
                  <span>{image.likes}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">読み込み中...</p>
        </div>
      )}

      {/* Load More Button */}
      {hasMore && !loading && (
        <div className="text-center">
          <Button onClick={loadMore} variant="outline">
            さらに読み込む
          </Button>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">{totalImages}</div>
          <div className="text-xs text-muted-foreground">公開作品</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">{totalLikes}</div>
          <div className="text-xs text-muted-foreground">総いいね数</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">{activeUsers}</div>
          <div className="text-xs text-muted-foreground">アクティブユーザー</div>
        </div>
      </div>
    </div>
  );
};
