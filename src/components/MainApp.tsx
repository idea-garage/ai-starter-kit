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

  // ローカルストレージから画像データを復元
  useEffect(() => {
    const savedImages = localStorage.getItem('artfulai_images');
    if (savedImages) {
      try {
        const parsedImages = JSON.parse(savedImages).map((img: any) => ({
          ...img,
          timestamp: new Date(img.timestamp)
        }));
        setImages(parsedImages);
      } catch (error) {
        console.error('Failed to load saved images:', error);
      }
    }

    const savedRemixImage = localStorage.getItem('artfulai_remix_image');
    if (savedRemixImage) {
      setRemixImageData(savedRemixImage);
    }
  }, []);

  // 画像データをローカルストレージに保存（容量制限対応）
  useEffect(() => {
    try {
      const dataToSave = JSON.stringify(images);
      
      // データサイズをチェック（5MB制限）
      const sizeInMB = new Blob([dataToSave]).size / (1024 * 1024);
      
      if (sizeInMB > 5) {
        // 古い画像を削除して容量を確保
        const reducedImages = images.slice(0, Math.floor(images.length / 2));
        localStorage.setItem('artfulai_images', JSON.stringify(reducedImages));
        setImages(reducedImages);
        
        toast({
          title: "ストレージ容量の制限",
          description: "古い画像を削除して容量を確保しました",
        });
      } else {
        localStorage.setItem('artfulai_images', dataToSave);
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'QuotaExceededError') {
        // 容量超過時は古い画像を削除
        const reducedImages = images.slice(0, Math.max(1, Math.floor(images.length * 0.3)));
        try {
          localStorage.setItem('artfulai_images', JSON.stringify(reducedImages));
          setImages(reducedImages);
          
          toast({
            title: "ストレージ容量が不足しています",
            description: "古い画像を削除しました。重要な画像はダウンロードしてください。",
            variant: "destructive",
          });
        } catch (secondError) {
          // それでも失敗する場合はローカルストレージをクリア
          localStorage.removeItem('artfulai_images');
          setImages([]);
          
          toast({
            title: "ストレージをリセットしました",
            description: "容量不足のため、すべての画像履歴を削除しました",
            variant: "destructive",
          });
        }
      } else {
        console.error('Failed to save images to localStorage:', error);
      }
    }
  }, [images]);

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
    // リミックス画像をローカルストレージに保存
    localStorage.setItem('artfulai_remix_image', image.url);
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
    localStorage.removeItem('artfulai_remix_image');
    setRemixImageData(null);
  };

  const clearOldImages = () => {
    try {
      localStorage.removeItem('artfulai_images');
      setImages([]);
      toast({
        title: "画像履歴をクリアしました",
        description: "ストレージ容量を確保するため、すべての画像履歴を削除しました",
      });
    } catch (error) {
      console.error('Failed to clear images:', error);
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
                <Button variant="ghost" size="icon" onClick={onLogout}>
                  <LogOut className="w-4 h-4" />
                </Button>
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