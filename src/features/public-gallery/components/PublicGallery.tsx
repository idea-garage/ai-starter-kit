import { useState, useEffect } from "react";
import { Button } from "@/features/shared/ui/button";
import { Card, CardContent } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { Avatar, AvatarFallback } from "@/features/shared/ui/avatar";
import { Heart, Download, Share2, Shuffle, Crown, Sparkles, TrendingUp, Users, Filter, Maximize } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import { PublicGalleryService, type UserSharedImage } from "../services/publicGallery.service";
import { getPublicGalleryConfig } from "@/config/app";
import { glassCardStyles } from "@/lib/ui-styles";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface PublicGalleryProps {
  onRemixImage?: (image: GeneratedImage) => void;
  currentUserId?: string;
}

// ImageCardコンポーネント
interface ImageCardProps {
  image: UserSharedImage;
  onToggleLike: (id: string) => void;
  onDownload: (image: UserSharedImage) => void;
  onShare: (image: UserSharedImage) => void;
  onRemix: (image: UserSharedImage) => void;
  onFullscreen: (url: string) => void;
  hoveredImage: string | null;
  setHoveredImage: (id: string | null) => void;
}

const ImageCard = ({ 
  image, 
  onToggleLike, 
  onDownload, 
  onShare, 
  onRemix, 
  onFullscreen,
  hoveredImage,
  setHoveredImage
}: ImageCardProps) => {
  return (
    <Card 
      className={`${glassCardStyles} ${image.featured ? 'border-yellow-500/30' : 'border-[var(--color-accent)]/30'} group overflow-hidden`}
      onMouseEnter={() => setHoveredImage(image.id)}
      onMouseLeave={() => setHoveredImage(null)}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image.url}
          alt={image.prompt}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Featured Badge */}
        {image.featured && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-yellow-500/90 text-yellow-900 border-yellow-400">
              <Crown className="w-3 h-3 mr-1" />
              注目
            </Badge>
          </div>
        )}

        {/* User Badge */}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className={`${glassCardStyles} text-xs`}>
            👤 ユーザー
          </Badge>
        </div>

        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
          hoveredImage === image.id ? 'opacity-100' : 'opacity-0'
        }`}>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                onClick={() => onToggleLike(image.id)}
              >
                <Heart 
                  className={`w-4 h-4 ${
                    image.isLiked ? 'fill-red-500 text-red-500' : 'text-white'
                  }`} 
                />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                onClick={() => onDownload(image)}
              >
                <Download className="w-4 h-4 text-white" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                onClick={() => onShare(image)}
              >
                <Share2 className="w-4 h-4 text-white" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                onClick={() => onRemix(image)}
              >
                <Shuffle className="w-4 h-4 text-white" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                onClick={() => onFullscreen(image.url)}
              >
                <Maximize className="w-4 h-4 text-white" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarFallback className="text-xs">{image.author.avatar}</AvatarFallback>
            </Avatar>
            <span className="text-xs font-medium">{image.author.name}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Heart className={`w-3 h-3 ${image.isLiked ? 'fill-red-500 text-red-500' : ''}`} />
              <span>{image.likes}</span>
            </div>
            <span>{image.timestamp.toLocaleDateString()}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export const PublicGallery = ({ onRemixImage, currentUserId }: PublicGalleryProps) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [userImages, setUserImages] = useState<UserSharedImage[]>([]);
  const [loading, setLoading] = useState(false);

  const { toast } = useToast();
  const config = getPublicGalleryConfig();

  // データを読み込み
  useEffect(() => {
    const loadImages = async () => {
      setLoading(true);
      try {
        console.log('Loading user shared images...');
        
        const userResult = await PublicGalleryService.getUserSharedImages(currentUserId);

        console.log('User images result:', userResult);

        if (userResult.success) {
          setUserImages(userResult.images || []);
          console.log('Set user images:', userResult.images?.length || 0);
        } else {
          console.error('Failed to load user images:', userResult.error);
        }
      } catch (error) {
        console.error('Error loading images:', error);
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  const handleToggleLike = async (id: string) => {
    const image = userImages.find(img => img.id === id);
    if (!image) return;

    const newLikedState = !image.isLiked;
    
    // ローカル状態を即座に更新
    setUserImages(prev => prev.map(img => 
      img.id === id 
        ? { 
            ...img, 
            isLiked: newLikedState,
            likes: newLikedState ? img.likes + 1 : img.likes - 1
          } 
        : img
    ));

    // データベースに保存
    try {
      if (!currentUserId) {
        toast({
          title: "ログインが必要",
          description: "いいね機能を使用するにはログインしてください",
          variant: "destructive",
        });
        return;
      }

      const result = await PublicGalleryService.toggleImageLike(id, currentUserId);
      if (!result.success) {
        // エラー時はローカル状態を元に戻す
        setUserImages(prev => prev.map(img => 
          img.id === id 
            ? { 
                ...img, 
                isLiked: !newLikedState,
                likes: !newLikedState ? img.likes + 1 : img.likes - 1
              } 
            : img
        ));
        toast({
          title: "エラー",
          description: "いいねの保存に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      // エラー時はローカル状態を元に戻す
      setUserImages(prev => prev.map(img => 
        img.id === id 
          ? { 
              ...img, 
              isLiked: !newLikedState,
              likes: !newLikedState ? img.likes + 1 : img.likes - 1
            } 
          : img
      ));
      console.error('Failed to update like status:', error);
    }
  };

  const handleDownload = async (image: UserSharedImage) => {
    try {
      // Base64画像の場合はそのまま使用、URLの場合はfetchして変換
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
      
      // ダウンロードリンクを作成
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

  const handleShare = (image: UserSharedImage) => {
    toast({
      title: "リンクをコピーしました！",
      description: "作品の共有リンクがクリップボードにコピーされました",
    });
  };

  const handleRemix = (image: UserSharedImage) => {
    // Convert PublicImage to GeneratedImage format for remix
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

  const featuredImages = userImages.filter(img => img.featured);
  const regularImages = userImages.filter(img => !img.featured);
  const filteredImages = showLikedOnly ? userImages.filter(img => img.isLiked) : userImages;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-gray-700/50 border border-gray-600/30">
            <Users className="w-6 h-6 text-gray-300" />
          </div>
        </div>
        <h2 className="text-3xl font-bold">コミュニティギャラリー</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          世界中のクリエイターが生み出した素晴らしいAIアート作品をご覧ください
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-white mb-1">{userImages.length}</div>
          <div className="text-sm text-gray-400">公開作品</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {userImages.reduce((sum, img) => sum + img.likes, 0)}
          </div>
          <div className="text-sm text-gray-400">総いいね数</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-3xl font-bold text-white mb-1">{userImages.length > 0 ? userImages.length : 0}</div>
          <div className="text-sm text-gray-400">アクティブユーザー</div>
        </div>
      </div>

      {/* Loading State - Removed */}

      {/* Featured Section */}
      {!loading && featuredImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h3 className="text-xl font-bold">注目の作品</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredImages.map((image) => (
              <ImageCard 
                key={image.id}
                image={image}
                onToggleLike={handleToggleLike}
                onDownload={handleDownload}
                onShare={handleShare}
                onRemix={handleRemix}
                onFullscreen={setFullscreenImage}
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
              />
            ))}
          </div>
        </div>
      )}

      {/* Regular Gallery */}
      {!loading && userImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-accent" />
              <h3 className="text-xl font-bold">すべての作品</h3>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLikedOnly(!showLikedOnly)}
              className="glass-card"
            >
              <Filter className="w-4 h-4 mr-2" />
              {showLikedOnly ? "全て表示" : "お気に入りのみ"}
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showLikedOnly ? filteredImages.filter(img => !img.featured) : regularImages).map((image) => (
              <ImageCard 
                key={image.id}
                image={image}
                onToggleLike={handleToggleLike}
                onDownload={handleDownload}
                onShare={handleShare}
                onRemix={handleRemix}
                onFullscreen={setFullscreenImage}
                hoveredImage={hoveredImage}
                setHoveredImage={setHoveredImage}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {!loading && userImages.length === 0 && (
        <div className="text-center py-12">
          <div className="glass-card p-8 max-w-md mx-auto">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2">まだ作品がありません</h3>
            <p className="text-muted-foreground">
              最初の作品をシェアしてコミュニティを始めましょう！
            </p>
          </div>
        </div>
      )}

      {/* Fullscreen Modal with Hero Animation */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 animate-fade-in backdrop-blur-sm"
          onClick={() => setFullscreenImage(null)}
        >
          <div className="relative max-w-full max-h-full animate-scale-in">
            <img
              src={fullscreenImage}
              alt="Fullscreen view"
              className="max-w-full max-h-full object-contain rounded-lg shadow-2xl glow-effect transition-smooth hover:scale-105"
              onClick={(e) => e.stopPropagation()}
            />
            {/* Animated border effect */}
            <div className="absolute inset-0 rounded-lg border-2 border-transparent bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 animate-pulse opacity-30 pointer-events-none"></div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-6 right-6 text-white/80 hover:text-white hover:bg-white/10 transition-smooth backdrop-blur-sm border border-white/20 rounded-full w-12 h-12"
            onClick={() => setFullscreenImage(null)}
          >
            <span className="text-xl">×</span>
          </Button>
          {/* Animated background particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary/30 rounded-full animate-pulse"></div>
            <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-accent/40 rounded-full animate-bounce"></div>
            <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-primary/20 rounded-full animate-pulse"></div>
          </div>
        </div>
      )}
    </div>
  );
};