import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageGenerator } from "./ImageGenerator";
import { BanananoEditMix } from "./BanananoEditMix.tsx";
import { ImageGallery } from "./ImageGallery";
import { PublicGallery } from "./PublicGallery";
import { RemixDialog } from "./RemixDialog";
import { useToast } from "@/components/ui/use-toast";
import { Banana, LogOut, Image, Wand2, Shuffle, Users } from "lucide-react";
import StorageService from "@/plugins/sugoude/bananano/services/storage.service";
import { supabase } from "@/integrations/supabase/client";
import type { User } from '@supabase/supabase-js';

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface MainAppProps {
  onLogout: () => void;
  user: User | null;
}

export const MainApp = ({ onLogout, user }: MainAppProps) => {
  const { toast } = useToast();
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [remixImage, setRemixImage] = useState<GeneratedImage | null>(null);
  const [activeTab, setActiveTab] = useState("generate");
  const [generatorMode, setGeneratorMode] = useState<"standard" | "bananano">("standard");
  const [remixImageData, setRemixImageData] = useState<string | null>(null);

  // Supabaseストレージから画像データを復元
  useEffect(() => {
    const loadUserImages = async () => {
      if (!user) return;

      try {
        const result = await StorageService.getUserImageMetadata(user.id);
        if (result.success && result.images) {
          setImages(result.images);
        } else {
          console.error('Failed to load images from Supabase:', result.error);
        }
      } catch (error) {
        console.error('Error loading user images:', error);
      }
    };

    loadUserImages();
  }, [user]);



  const handleImageGenerated = async (image: GeneratedImage) => {
    if (!user) return;

    try {
      // Supabaseストレージに画像をアップロード
      const uploadResult = await StorageService.uploadImage(
        user.id, 
        image.url, 
        `generated-${image.id}.png`
      );

      if (uploadResult.success && uploadResult.url) {
        // ストレージURLで画像データを更新
        const updatedImage = { ...image, url: uploadResult.url };
        
        // メタデータをデータベースに保存
        await StorageService.saveImageMetadata({
          ...updatedImage,
          userId: user.id
        });

        setImages(prev => [updatedImage, ...prev]);
      } else {
        // ストレージ失敗時はローカルのまま表示
        setImages(prev => [image, ...prev]);
        toast({
          title: "ストレージ保存エラー",
          description: "画像は生成されましたが、クラウド保存に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      // エラー時もローカル表示は継続
      setImages(prev => [image, ...prev]);
      console.error('Storage save error:', error);
    }

    setActiveTab("gallery");
  };

  const handleToggleLike = (id: string) => {
    setImages(prev => prev.map(img => 
      img.id === id ? { ...img, isLiked: !img.isLiked } : img
    ));
  };

  const handleRemixImage = (image: GeneratedImage) => {
    setRemixImageData(image.url);
    
    // banananoタブに切り替え
    setGeneratorMode("bananano");
    setActiveTab("generate");
  };

  const handleToggleVisibility = (id: string) => {
    setImages(prev => prev.map(img => {
      if (img.id === id) {
        // Cycle through visibility options
        const nextVisibility = 
          img.visibility === "private" ? "community" :
          img.visibility === "community" ? "public" : "private";
        return { ...img, visibility: nextVisibility };
      }
      return img;
    }));
  };

  const handleRemixComplete = (newImage: GeneratedImage) => {
    setImages(prev => [newImage, ...prev]);
    setRemixImage(null);
  };

  const clearRemixImage = () => {
    setRemixImageData(null);
  };

  const clearOldImages = async () => {
    if (!user) return;
    
    try {
      // Supabaseから画像を削除
      for (const image of images) {
        // ストレージから画像ファイルを削除
        if (image.url.includes('supabase.co')) {
          const pathMatch = image.url.match(/\/storage\/v1\/object\/public\/bananano\/(.+)/);
          if (pathMatch) {
            await StorageService.deleteImage(pathMatch[1]);
          }
        }
      }
      
      // データベースからメタデータを削除（StorageService経由）
      for (const image of images) {
        try {
          await StorageService.deleteImageMetadata(image.id);
        } catch (error) {
          console.error(`Failed to delete metadata for image ${image.id}:`, error);
        }
      }
      
      setImages([]);
      toast({ title: "履歴クリア完了", description: "すべての画像履歴を削除しました" });
    } catch (error) {
      console.error('Failed to clear images:', error);
      toast({ 
        title: "エラー", 
        description: "画像履歴の削除に失敗しました", 
        variant: "destructive" 
      });
    }
  };

  return (
    <div className="min-h-screen">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="min-h-screen">
        {/* Header */}
        <header className="glass-card border-b border-accent/30 sticky top-0 z-40">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500">
                  <Banana className="w-6 h-6 text-white" />
                </div>
                <h1 className="text-2xl font-bold gradient-text">ArtfulAI</h1>
              </div>
              
              <div className="flex items-center gap-4">
                {/* Navigation Tabs */}
                <TabsList className="glass-card p-1 grid grid-cols-3 w-80">
                <TabsTrigger value="generate" className="flex items-center gap-2">
                  <Wand2 className="w-4 h-4" />
                  生成
                </TabsTrigger>
                <TabsTrigger value="gallery" className="flex items-center gap-2">
                  <Image className="w-4 h-4" />
                  ギャラリー
                </TabsTrigger>
                <TabsTrigger value="public" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  公開作品
                </TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-4">
                <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                  <span>{images.length}</span>
                  <span>作品</span>
                </div>
                {user && (
                  <span className="text-sm text-muted-foreground">
                    {user.email}
                  </span>
                )}
                <Button variant="ghost" size="icon" onClick={onLogout} title="ログアウト">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-6 py-8">
          <TabsContent value="generate" className="space-y-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-2">素晴らしい作品を作りましょう</h2>
                <p className="text-muted-foreground">
                  アイデアをAIで美しいビジュアルアートに変換
                </p>
              </div>
              {/* 生成モード切替（デザインテイスト維持） */}
              <div className="glass-card border-accent/30 rounded-lg p-1 mb-4 flex w-full max-w-md mx-auto">
                <button
                  className={`flex-1 px-3 py-2 rounded-md text-sm transition-colors ${
                    generatorMode === "standard"
                      ? "bg-accent/10 text-accent"
                      : "text-muted-foreground hover:text-accent"
                  }`}
                  onClick={() => setGeneratorMode("standard")}
                >
                  標準
                </button>
                <button
                  className={`flex-1 px-3 py-2 rounded-md text-sm transition-colors ${
                    generatorMode === "bananano"
                      ? "bg-accent/10 text-accent"
                      : "text-muted-foreground hover:text-accent"
                  }`}
                  onClick={() => setGeneratorMode("bananano")}
                >
                  Bananano
                </button>
              </div>
              {generatorMode === "standard" ? (
                <ImageGenerator onImageGenerated={handleImageGenerated} />
              ) : (
                <BanananoEditMix 
                  onImageGenerated={handleImageGenerated} 
                  remixImageUrl={remixImageData}
                  onClearRemixImage={clearRemixImage}
                />
              )}
            </div>
          </TabsContent>

          <TabsContent value="gallery">
            <ImageGallery 
              images={images}
              onToggleLike={handleToggleLike}
              onRemixImage={handleRemixImage}
              onToggleVisibility={handleToggleVisibility}
              onClearAllImages={clearOldImages}
            />
          </TabsContent>

          <TabsContent value="public">
            <PublicGallery onRemixImage={handleRemixImage} />
          </TabsContent>
        </main>
      </Tabs>

      {/* Remix Dialog */}
      {remixImage && (
        <RemixDialog
          image={remixImage}
          onClose={() => setRemixImage(null)}
          onRemixComplete={handleRemixComplete}
        />
      )}
    </div>
  );
};