import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Heart, Crown, Users, ArrowRight, Lock } from "lucide-react";

interface PublicPreviewGalleryProps {
  onSignUp: () => void;
}

const featuredImages = [
  {
    id: "featured-1",
    url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=800&fit=crop",
    prompt: "光るキノコと幻想的な照明がある魔法の森",
    likes: 47,
    author: { name: "桜井美咲", avatar: "🌸" },
  },
  {
    id: "featured-2", 
    url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=800&fit=crop",
    prompt: "星空の下で踊る妖精たち、月明かりの森",
    likes: 63,
    author: { name: "佐藤光", avatar: "✨" },
  },
  {
    id: "featured-3",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=800&fit=crop",
    prompt: "サイバーパンクの未来都市、ネオンライトが輝く夜景",
    likes: 32,
    author: { name: "田中雄太", avatar: "🚀" },
  },
];

export const PublicPreviewGallery = ({ onSignUp }: PublicPreviewGalleryProps) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-3 rounded-lg bg-gradient-to-r from-primary to-accent">
            <Users className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-4xl font-bold">コミュニティギャラリー</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          世界中のクリエイターが生み出した素晴らしいAIアート作品
        </p>
        <Badge variant="secondary" className="glass-card text-sm px-4 py-2">
          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
          注目の作品のみ表示中
        </Badge>
      </div>

      {/* Featured Gallery Preview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {featuredImages.map((image) => (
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

              {/* Locked overlay for non-authenticated users */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center text-white">
                  <Lock className="w-6 h-6 mx-auto mb-2" />
                  <p className="text-sm font-medium">ログインして詳細を表示</p>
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
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Heart className="w-3 h-3" />
                  <span>{image.likes}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stats Preview */}
      <div className="grid grid-cols-3 gap-4 max-w-md mx-auto">
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">1,234</div>
          <div className="text-xs text-muted-foreground">公開作品</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">5,678</div>
          <div className="text-xs text-muted-foreground">総いいね数</div>
        </div>
        <div className="glass-card p-4 text-center">
          <div className="text-2xl font-bold text-accent">89</div>
          <div className="text-xs text-muted-foreground">アクティブユーザー</div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="text-center space-y-4 max-w-lg mx-auto">
        <div className="glass-card p-6 border-accent/30">
          <h3 className="text-xl font-bold mb-2">すべての作品を見るには</h3>
          <p className="text-muted-foreground mb-4">
            完全なギャラリーへのアクセス、作品の作成・共有には無料アカウントが必要です
          </p>
          <div className="space-y-3">
            <Button 
              variant="hero" 
              size="lg" 
              className="w-full"
              onClick={onSignUp}
            >
              無料でアカウント作成
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
              <span>✨ 無制限生成</span>
              <span>🎨 作品共有</span>
              <span>❤️ いいね・コメント</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};