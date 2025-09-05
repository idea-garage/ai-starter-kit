/**
 * モックギャラリーコンポーネント
 * サンプル作品を表示する独立したコンポーネント
 */

import { useState } from "react";
import { Button } from "@/features/shared/ui/button";
import { Card, CardContent } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { Avatar, AvatarFallback } from "@/features/shared/ui/avatar";
import { Heart, Download, Share2, Shuffle, Crown, TrendingUp, Maximize } from "lucide-react";
import { useToast } from "@/features/shared/ui/use-toast";
import { mockPublicImages, type PublicImage } from "../data/mockData";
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

interface MockGalleryProps {
  onRemixImage?: (image: GeneratedImage) => void;
}

export const MockGallery = ({ onRemixImage }: MockGalleryProps) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [images, setImages] = useState<PublicImage[]>(mockPublicImages);

  const { toast } = useToast();
  const config = getPublicGalleryConfig();

  const handleToggleLike = (id: string) => {
    setImages(prev => prev.map(img => 
      img.id === id 
        ? { 
            ...img, 
            isLiked: !img.isLiked,
            likes: img.isLiked ? img.likes - 1 : img.likes + 1
          } 
        : img
    ));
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

  const featuredImages = images.filter(img => img.featured);
  const regularImages = images.filter(img => !img.featured);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500">
            <Crown className="w-6 h-6 text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-bold">{config.MOCK_SECTION_TITLE}</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          サンプル作品でAIアートの可能性を体験してください
        </p>
      </div>

      {/* Featured Section */}
      {featuredImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h3 className="text-xl font-bold">注目のサンプル作品</h3>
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
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-accent" />
          <h3 className="text-xl font-bold">すべてのサンプル作品</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularImages.map((image) => (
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

      {/* Fullscreen Modal */}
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
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-6 right-6 text-white/80 hover:text-white hover:bg-white/10 transition-smooth backdrop-blur-sm border border-white/20 rounded-full w-12 h-12"
            onClick={() => setFullscreenImage(null)}
          >
            <span className="text-xl">×</span>
          </Button>
        </div>
      )}
    </div>
  );
};

// ImageCardコンポーネント
interface ImageCardProps {
  image: PublicImage;
  onToggleLike: (id: string) => void;
  onDownload: (image: PublicImage) => void;
  onShare: (image: PublicImage) => void;
  onRemix: (image: PublicImage) => void;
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

        {/* Sample Badge */}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className={`${glassCardStyles} text-xs`}>
            🎨 サンプル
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
