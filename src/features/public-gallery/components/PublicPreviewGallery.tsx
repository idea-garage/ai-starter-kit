import { useState, useEffect } from "react";
import { Button } from "@/features/shared/ui/button";
import { Card, CardContent } from "@/features/shared/ui/card";
import { Badge } from "@/features/shared/ui/badge";
import { Avatar, AvatarFallback } from "@/features/shared/ui/avatar";
import { Heart, Crown, Users, ArrowRight, Lock, Sparkles } from "lucide-react";
import { PublicGalleryService, type UserSharedImage } from "../services/publicGallery.service";
import { MockGallery } from "./MockGallery";
interface PublicPreviewGalleryProps {
  onSignUp: () => void;
}
export const PublicPreviewGallery = ({
  onSignUp
}: PublicPreviewGalleryProps) => {
  const [userImages, setUserImages] = useState<UserSharedImage[]>([]);
  const [loading, setLoading] = useState(false);

  // データを読み込み
  useEffect(() => {
    const loadImages = async () => {
      setLoading(true);
      try {
        const userResult = await PublicGalleryService.getUserSharedImages();

        if (userResult.success) {
          setUserImages(userResult.images || []);
        }
      } catch (error) {
        // エラーハンドリング
      } finally {
        setLoading(false);
      }
    };

    loadImages();
  }, []);

  const featuredImages = userImages.filter(img => img.featured).slice(0, 3);
  const displayImages = featuredImages.length > 0 ? featuredImages : userImages.slice(0, 3); // 注目作品がない場合は最新3件を表示
  const totalLikes = userImages.reduce((sum, img) => sum + img.likes, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="p-2 rounded-lg bg-gray-700/50 border border-gray-600/30">
            <Users className="w-6 h-6 text-gray-300" />
          </div>
        </div>
        <h2 className="font-bold text-2xl text-slate-300">コミュニティギャラリー</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          世界中のクリエイターが生み出した素晴らしいAIアート作品
        </p>
        <Badge variant="secondary" className="glass-card text-sm px-4 py-2">
          <Crown className="w-4 h-4 mr-2 text-yellow-500" />
          {featuredImages.length > 0 ? '注目の作品のみ表示中' : '最新の作品を表示中'}
        </Badge>
      </div>

      {/* Loading State - Removed */}

      {/* Featured Gallery Preview */}
      {!loading && displayImages.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayImages.map(image => (
            <Card key={image.id} className="glass-card border-yellow-500/30 group overflow-hidden">
              <div className="relative aspect-square overflow-hidden">
                <img 
                  src={image.url} 
                  alt={image.prompt} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                />
                
                {image.featured && (
                  <div className="absolute top-2 left-2">
                    <Badge className="bg-yellow-500/90 text-yellow-900 border-yellow-400">
                      <Crown className="w-3 h-3 mr-1" />
                      注目
                    </Badge>
                  </div>
                )}

                {/* Locked overlay for non-authenticated users */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center text-white">
                    <Lock className="w-6 h-6 mx-auto mb-2" />
                    <p className="text-sm font-medium">ログインして詳細を表示</p>
                  </div>
                </div>
              </div>

            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && displayImages.length === 0 && (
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


      {/* Call to Action */}
      <div className="text-center space-y-4 max-w-lg mx-auto">
        <div className="glass-card p-6 border-accent/30">
          <h3 className="text-xl font-bold mb-2">あなたの作品を作ろう</h3>
          <p className="text-sm text-muted-foreground mb-4">
            作品の生成・共有にはアカウントが必要です
          </p>
          <div className="space-y-3">
            <Button variant="hero" size="lg" className="w-full" onClick={onSignUp}>
              アカウント作成
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Mock Gallery for Preview - コミュニティ作品がない場合のみ表示 */}
      {userImages.length === 0 && (
        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-lg font-bold mb-2">サンプル作品</h3>
            <p className="text-sm text-muted-foreground">
              AIアートの可能性を体験してください
            </p>
          </div>
          <MockGallery />
        </div>
      )}
    </div>
  );
};