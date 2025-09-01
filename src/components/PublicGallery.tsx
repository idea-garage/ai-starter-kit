import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Heart, Download, Share2, Shuffle, Crown, Sparkles, TrendingUp, Users, Filter, Maximize } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface PublicImage {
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
}

export const PublicGallery = ({ onRemixImage }: PublicGalleryProps) => {
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [showLikedOnly, setShowLikedOnly] = useState(false);
  const [fullscreenImage, setFullscreenImage] = useState<string | null>(null);
  const [images, setImages] = useState<PublicImage[]>([
    // Featured Images
    {
      id: "1",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop",
      prompt: "光るキノコと幻想的な照明がある魔法の森",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 47,
      isLiked: false,
      author: { name: "桜井美咲", avatar: "🌸" },
      featured: true,
    },
    {
      id: "2", 
      url: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=800&fit=crop",
      prompt: "サイバーパンクの未来都市、ネオンライトが輝く夜景",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      likes: 32,
      isLiked: true,
      author: { name: "田中雄太", avatar: "🚀" },
      featured: true,
    },
    {
      id: "3",
      url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=800&fit=crop",
      prompt: "古代の神殿に差し込む神秘的な光",
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      likes: 28,
      isLiked: false,
      author: { name: "山田花子", avatar: "⛩️" },
      featured: true,
    },
    {
      id: "4",
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop",
      prompt: "星空の下で踊る妖精たち、月明かりの森",
      timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
      likes: 63,
      isLiked: false,
      author: { name: "佐藤光", avatar: "✨" },
      featured: true,
    },
    // Regular Images
    {
      id: "5",
      url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=800&fit=crop",
      prompt: "深海の神秘的な生物、光るクラゲの群れ",
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
      likes: 19,
      isLiked: false,
      author: { name: "海野太郎", avatar: "🌊" },
    },
    {
      id: "6",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop",
      prompt: "雪山の頂上に立つ孤独な城、オーロラの夜",
      timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000),
      likes: 41,
      isLiked: true,
      author: { name: "北山雪恵", avatar: "❄️" },
    },
    {
      id: "7",
      url: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=800&fit=crop",
      prompt: "虹色の羽を持つドラゴンが飛ぶ雲海",
      timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000),
      likes: 72,
      isLiked: false,
      author: { name: "龍神太郎", avatar: "🐉" },
    },
    {
      id: "8",
      url: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&h=800&fit=crop",
      prompt: "水晶の洞窟で瞑想する僧侶",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
      likes: 35,
      isLiked: false,
      author: { name: "禅田一心", avatar: "🧘" },
    },
    {
      id: "9",
      url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop",
      prompt: "宇宙ステーションから見た地球の美しい朝",
      timestamp: new Date(Date.now() - 28 * 60 * 60 * 1000),
      likes: 58,
      isLiked: true,
      author: { name: "星野宇宙", avatar: "🚀" },
    },
    {
      id: "10",
      url: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=800&h=800&fit=crop",
      prompt: "炎のフェニックスが舞い上がる火山の夜",
      timestamp: new Date(Date.now() - 32 * 60 * 60 * 1000),
      likes: 94,
      isLiked: false,
      author: { name: "火口明", avatar: "🔥" },
    },
    {
      id: "11",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=800&fit=crop",
      prompt: "時空を歪ませる魔法陣、紫の光",
      timestamp: new Date(Date.now() - 36 * 60 * 60 * 1000),
      likes: 45,
      isLiked: false,
      author: { name: "魔法使いリン", avatar: "🔮" },
    },
    {
      id: "12",
      url: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=800&fit=crop",
      prompt: "桜吹雪の中で舞う舞妓さん",
      timestamp: new Date(Date.now() - 40 * 60 * 60 * 1000),
      likes: 67,
      isLiked: true,
      author: { name: "京都花子", avatar: "🌸" },
    },
  ]);

  const { toast } = useToast();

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
      link.download = `artfulai-${image.author.name}-${image.id}-${Date.now()}.png`;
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

  const featuredImages = images.filter(img => img.featured);
  const regularImages = images.filter(img => !img.featured);
  const filteredImages = showLikedOnly ? images.filter(img => img.isLiked) : images;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-gradient-to-r from-primary to-accent">
            <Users className="w-6 h-6 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold">コミュニティギャラリー</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          世界中のクリエイターが生み出した素晴らしいAIアート作品をご覧ください
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">{images.length}</div>
          <div className="text-xs text-muted-foreground">公開作品</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">{images.reduce((sum, img) => sum + img.likes, 0)}</div>
          <div className="text-xs text-muted-foreground">総いいね数</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">6</div>
          <div className="text-xs text-muted-foreground">アクティブユーザー</div>
        </div>
      </div>

      {/* Featured Section */}
      {featuredImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h3 className="text-xl font-bold">注目の作品</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredImages.map((image) => (
              <Card 
                key={image.id}
                className="glass-card border-yellow-500/30 group overflow-hidden"
                onMouseEnter={() => setHoveredImage(image.id)}
                onMouseLeave={() => setHoveredImage(null)}
              >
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
                          onClick={() => handleToggleLike(image.id)}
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
                          onClick={() => handleDownload(image)}
                        >
                          <Download className="w-4 h-4 text-white" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                          onClick={() => handleShare(image)}
                        >
                          <Share2 className="w-4 h-4 text-white" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                          onClick={() => handleRemix(image)}
                        >
                          <Shuffle className="w-4 h-4 text-white" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                          onClick={() => setFullscreenImage(image.url)}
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
            ))}
          </div>
        </div>
      )}

      {/* Regular Gallery */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <h3 className="text-xl font-bold">すべての作品</h3>
          </div>
          <Button
            variant={showLikedOnly ? "default" : "outline"}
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
            <Card 
              key={image.id}
              className="glass-card border-accent/30 group overflow-hidden"
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.prompt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                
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
                        onClick={() => handleToggleLike(image.id)}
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
                        onClick={() => handleDownload(image)}
                      >
                        <Download className="w-4 h-4 text-white" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                        onClick={() => handleShare(image)}
                      >
                        <Share2 className="w-4 h-4 text-white" />
                      </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                          onClick={() => handleRemix(image)}
                        >
                          <Shuffle className="w-4 h-4 text-white" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="bg-white/20 backdrop-blur-sm border border-white/30 hover:bg-white/30"
                          onClick={() => setFullscreenImage(image.url)}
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
          ))}
        </div>
      </div>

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