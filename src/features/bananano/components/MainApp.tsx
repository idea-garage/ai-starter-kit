import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ImageGenerator } from "./ImageGenerator";
import { BanananoEditMix } from "./BanananoEditMix";
import { ImageGallery } from "./ImageGallery";
import { PublicGallery } from "./PublicGallery";
import { MockGallery } from "./MockGallery";
import { RemixDialog } from "./RemixDialog";
import { MyPage } from "../mypage/MyPage";
import { useToast } from "@/hooks/use-toast";
import { Banana, LogOut, Image, Wand2, Shuffle, Users, User as UserIcon } from "lucide-react";
import { UserAvatar } from "@/components/common/UserAvatar";
import { ImageService } from "@/plugins/gemini-images/services/image.service.ts";
import { supabase } from "@/integrations/supabase/client";
import { getAppName, getAppDescription, getGeminiImageModel } from "@/config/app";
import type { User } from '@supabase/supabase-js';
import { ImageSelector } from "@/plugins/gemini-images/components/ui/ImageSelector.tsx";

interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
  timestamp: Date;
  isLiked: boolean;
  visibility: "private" | "community" | "public";
}

interface BanananoAppProps {
  onLogout: () => void;
  user: User | null;
}

export const BanananoApp = ({ onLogout, user }: BanananoAppProps) => {
  const { toast } = useToast();
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [remixImage, setRemixImage] = useState<GeneratedImage | null>(null);
  const [activeTab, setActiveTab] = useState("generate");
  const [generatorMode, setGeneratorMode] = useState<"standard" | "edit" | "mix">("standard");
  const [remixImageData, setRemixImageData] = useState<string | null>(null);
  const [userProfile, setUserProfile] = useState<any>(null);

  // ユーザープロフィールを読み込み
  useEffect(() => {
    const loadUserProfile = async () => {
      if (!user) return;

      try {
        const { ProfileService } = await import('@/plugins/user-auth');
        const profileService = new ProfileService(supabase);
        const profile = await profileService.getProfile(user.id);
        setUserProfile(profile);
        console.log('Loaded user profile:', profile);
      } catch (error) {
        console.error('Error loading user profile:', error);
      }
    };

    loadUserProfile();
  }, [user?.id]);

  // Supabaseストレージから画像データを復元
  useEffect(() => {
    const loadUserImages = async () => {
      if (!user) return;

      try {
        const result = await ImageService.getUserImages(user.id);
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
  }, [user?.id]); // user.idのみを依存配列に追加



  const handleImageGenerated = async (image: GeneratedImage) => {
    if (!user) return;

    try {
      // ImageServiceを使用して画像を保存
      const result = await ImageService.saveGeneratedImage(
        user.id,
        image.url,
        image.prompt,
        {
          generationMode: 'text2image',
          toolName: 'Standard Generator',
          provider: 'gemini',
          modelName: getGeminiImageModel(), // 設定ファイルから取得
          visibility: image.visibility
        }
      );

      if (result.success && result.image) {
        setImages(prev => [result.image!, ...prev]);
      } else {
        // エラー時はローカルのまま表示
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

  const handleToggleLike = async (id: string) => {
    const image = images.find(img => img.id === id);
    if (!image) return;

    const newLikedState = !image.isLiked;
    
    // ローカル状態を即座に更新
    setImages(prev => prev.map(img => 
      img.id === id ? { ...img, isLiked: newLikedState } : img
    ));

    // データベースに保存
    try {
      if (!user) return;
      const result = await ImageService.toggleImageLike(id, user.id);
      if (!result.success) {
        // エラー時はローカル状態を元に戻す
        setImages(prev => prev.map(img => 
          img.id === id ? { ...img, isLiked: !newLikedState } : img
        ));
        toast({
          title: "エラー",
          description: "お気に入り状態の保存に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      // エラー時はローカル状態を元に戻す
      setImages(prev => prev.map(img => 
        img.id === id ? { ...img, isLiked: !newLikedState } : img
      ));
      console.error('Failed to update like status:', error);
    }
  };

  const handleRemixImage = (image: GeneratedImage) => {
    setRemixImageData(image.url);
    
    // 画像編集タブに切り替え
    setGeneratorMode("edit");
    setActiveTab("generate");
  };

  const handleToggleVisibility = async (id: string) => {
    const image = images.find(img => img.id === id);
    if (!image) return;

    const nextVisibility = 
      image.visibility === "private" ? "community" :
      image.visibility === "community" ? "public" : "private";

    // ローカル状態を即座に更新
    setImages(prev => prev.map(img => {
      if (img.id === id) {
        return { ...img, visibility: nextVisibility };
      }
      return img;
    }));

    // データベースに保存
    try {
      const result = await ImageService.updateImageVisibility(id, nextVisibility);
      if (!result.success) {
        // エラー時はローカル状態を元に戻す
        setImages(prev => prev.map(img => {
          if (img.id === id) {
            return { ...img, visibility: image.visibility };
          }
          return img;
        }));
        toast({
          title: "エラー",
          description: "公開設定の保存に失敗しました",
          variant: "destructive",
        });
      }
    } catch (error) {
      // エラー時はローカル状態を元に戻す
      setImages(prev => prev.map(img => {
        if (img.id === id) {
          return { ...img, visibility: image.visibility };
        }
        return img;
      }));
      console.error('Failed to update visibility:', error);
    }
  };

  const handleDeleteImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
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
      // ImageServiceを使用して画像を削除
      for (const image of images) {
        try {
          await ImageService.deleteImage(image.id, user.id);
        } catch (error) {
          console.error(`Failed to delete image ${image.id}:`, error);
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
        <header className="bg-gray-900/90 backdrop-blur-sm border-b border-gray-700/50 sticky top-0 z-40">
          <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              {/* ロゴ部分 - モバイルではロゴのみ、デスクトップではアプリ名も表示 */}
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-yellow-400 to-yellow-500">
                  <Banana className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <h1 className="hidden sm:block text-xl sm:text-2xl font-bold gradient-text">{getAppName()}</h1>
              </div>
              
              {/* ナビゲーションタブ - デスクトップ用 */}
              <div className="hidden md:flex items-center gap-4">
                <TabsList className="bg-gray-800/90 backdrop-blur-sm border border-gray-600/50 p-1 grid grid-cols-3 w-96">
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
              </div>
              
              {/* モバイル用ナビゲーション - アイコンのみ */}
              <div className="md:hidden flex items-center gap-2">
                <TabsList className="bg-gray-800/90 backdrop-blur-sm border border-gray-600/50 p-1 grid grid-cols-4 w-40">
                  <TabsTrigger value="generate" className="p-2">
                    <Wand2 className="w-4 h-4" />
                  </TabsTrigger>
                  <TabsTrigger value="gallery" className="p-2">
                    <Image className="w-4 h-4" />
                  </TabsTrigger>
                  <TabsTrigger value="public" className="p-2">
                    <Users className="w-4 h-4" />
                  </TabsTrigger>
                  <TabsTrigger value="mypage" className="p-2">
                    <UserIcon className="w-4 h-4" />
                  </TabsTrigger>
                </TabsList>
              </div>
              
              {/* 右側メニュー */}
              <div className="flex items-center gap-2 sm:gap-4">
                {/* AIツールへのリンク */}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => window.location.href = '/dev'}
                  className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground hover:text-white"
                >
                  <Wand2 className="w-4 h-4" />
                  AIツール
                </Button>
                
                {/* ユーザーアバター - マイページへ移動 */}
                {user && (
                  <UserAvatar
                    user={user}
                    displayName={userProfile?.displayName}
                    avatarUrl={userProfile?.avatarUrl}
                    size="md"
                    onClick={() => setActiveTab("mypage")}
                    className="w-8 h-8 sm:w-10 sm:h-10"
                  />
                )}
                
                {/* ログアウトボタン */}
                <Button variant="ghost" size="icon" onClick={onLogout} title="ログアウト" className="w-8 h-8 sm:w-10 sm:h-10">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <TabsContent value="generate" className="space-y-8">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-4">
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">素晴らしい作品を作りましょう</h2>
                <p className="text-muted-foreground text-xs sm:text-sm lg:text-base">
                  {getAppDescription()}
                </p>
              </div>
                            {/* 生成モード切替（3つのタブ） */}
              <div className="bg-gray-800/90 backdrop-blur-sm border border-gray-600/50 rounded-lg p-1 mb-4 flex w-full max-w-2xl mx-auto">
                <button
                  className={`flex-1 px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm transition-colors whitespace-nowrap ${
                    generatorMode === "standard"
                      ? "bg-purple-500/20 text-purple-400"
                      : "text-gray-400 hover:text-purple-400"
                  }`}
                  onClick={() => setGeneratorMode("standard")}
                >
                  テキストから
                </button>
                <button
                  className={`flex-1 px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm transition-colors whitespace-nowrap ${
                    generatorMode === "edit"
                      ? "bg-purple-500/20 text-purple-400"
                      : "text-gray-400 hover:text-purple-400"
                  }`}
                  onClick={() => setGeneratorMode("edit")}
                >
                  画像編集
                </button>
                <button
                  className={`flex-1 px-2 sm:px-3 py-2 rounded-md text-xs sm:text-sm transition-colors whitespace-nowrap ${
                    generatorMode === "mix"
                      ? "bg-purple-500/20 text-purple-400"
                      : "text-gray-400 hover:text-purple-400"
                  }`}
                  onClick={() => setGeneratorMode("mix")}
                >
                  画像合成
                </button>
              </div>
              
              {generatorMode === "standard" ? (
                <ImageGenerator onImageGenerated={handleImageGenerated} />
              ) : (
                <BanananoEditMix 
                  onImageGenerated={handleImageGenerated} 
                  remixImageUrl={remixImageData}
                  onClearRemixImage={clearRemixImage}
                  mode={generatorMode === "edit" ? "edit" : "mix"}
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
              onDeleteImage={handleDeleteImage}
              onClearAllImages={clearOldImages}
            />
          </TabsContent>

          <TabsContent value="public">
            <div className="space-y-8">
              <PublicGallery onRemixImage={handleRemixImage} currentUserId={user?.id} />
              <MockGallery onRemixImage={handleRemixImage} />
            </div>
          </TabsContent>

          <TabsContent value="mypage">
            <MyPage user={user} />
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