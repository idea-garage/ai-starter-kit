import { supabase } from '../../base/services/supabase.service';
import { dateUtils } from '../../base/services/base.service';

interface GenerateImageRequest {
  prompt: string;
  images?: string[]; // Base64 encoded images
  style?: string;
  iterations?: number;
  generateImage?: boolean;
  enablePromptEnhancement?: boolean;
  mode?: 'text-to-image' | 'image-edit' | 'style-transfer' | 'iterative-edit' | 'text-render';
  aspectRatio?: string;
  quality?: string;
  mood?: string;
  negativePrompt?: string;
  provider?: string;
  modelName?: string;
}

interface GenerateImageResponse {
  success: boolean;
  mode?: string;
  enhancedPrompt?: string;
  originalPrompt?: string;
  generatedImage?: string;
  message?: string;
  error?: string;
}

export class ImageGenerationService {
  /**
   * 画像生成を実行
   */
  static async generateImage(request: GenerateImageRequest): Promise<GenerateImageResponse> {
    try {
      console.log('ImageGenerationService.generateImage called with:', {
        prompt: request.prompt,
        imagesCount: request.images?.length || 0,
        mode: request.mode,
        generateImage: request.generateImage
      });

      const { data, error } = await supabase.functions.invoke('gemini-image-generator', {
        body: {
          ...request
        }
      });

      console.log('Supabase function response:', {
        hasData: !!data,
        hasError: !!error,
        dataKeys: data ? Object.keys(data) : [],
        errorMessage: error?.message
      });

      if (error) {
        console.error('Supabase function error:', error);
        return {
          success: false,
          error: error.message
        };
      }

      const response = data as GenerateImageResponse;
      console.log('Processed response:', {
        success: response.success,
        hasGeneratedImage: !!response.generatedImage,
        generatedImageLength: response.generatedImage?.length || 0,
        mode: response.mode,
        message: response.message
      });

      return response;
    } catch (error) {
      console.error('Image generation service error:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred'
      };
    }
  }

  /**
   * プロンプトのみを強化（画像生成なし）
   */
  static async enhancePrompt(request: Omit<GenerateImageRequest, 'generateImage'>): Promise<GenerateImageResponse> {
    return this.generateImage({
      ...request,
      generateImage: false
    });
  }

  /**
   * 汎用画像生成
   */
  static async generateGeneralImage(
    prompt: string,
    style: string = '自然',
    quality: string = '標準',
    size: string = '1024x1024'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt,
      mode: 'text-to-image',
      style,
      quality,
      aspectRatio: size,
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 商品背景合成
   */
  static async generateProductBackgroundSynthesis(
    prompt: string,
    inputImage: string,
    backgroundType: string = '自然風景',
    intensity: number = 70
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `商品画像の背景を${backgroundType}に変更し、商品を際立たせてください。強度: ${intensity}%`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * スタイル転写
   */
  static async generateStyleTransfer(
    contentImage: string,
    styleImage: string,
    intensity: number = 50
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `スタイル転写を実行してください。内容画像の内容を保持しつつ、スタイル画像の特徴を適用します。転写強度: ${intensity}%`,
      images: [contentImage, styleImage],
      mode: 'style-transfer',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 反復編集
   */
  static async generateIterativeEdit(
    inputImage: string,
    editType: string,
    iterations: number = 3
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `反復編集を実行してください。編集タイプ: ${editType}`,
      images: [inputImage],
      mode: 'iterative-edit',
      iterations,
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * テキスト描画
   */
  static async generateTextRender(
    text: string,
    font: string = 'Inter',
    style: string = 'モダン'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `テキスト「${text}」を${font}フォントで${style}なスタイルで描画してください`,
      mode: 'text-render',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 画像融合
   */
  static async generateImageFusion(
    images: string[],
    fusionMethod: string = '自然な融合',
    outputSize: string = '1024x1024'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `複数画像を${fusionMethod}で融合してください`,
      images,
      mode: 'image-edit',
      aspectRatio: outputSize,
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 背景除去
   */
  static async removeBackground(
    inputImage: string
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: '背景を完全に削除して透明にする',
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * オブジェクト除去
   */
  static async removeObject(
    inputImage: string,
    objectDescription: string
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像内の「${objectDescription}」を削除してください`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 色調整
   */
  static async adjustColors(
    inputImage: string,
    adjustment: string = '自然な色合い'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `色合いを${adjustment}に調整してください`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 照明調整
   */
  static async adjustLighting(
    inputImage: string,
    lighting: string = '自然光'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `照明を${lighting}に調整してください`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 詳細強化
   */
  static async enhanceDetails(
    inputImage: string,
    intensity: number = 50
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像の詳細を強化してください。強度: ${intensity}%`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * ノイズ除去
   */
  static async removeNoise(
    inputImage: string
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: '画像のノイズを除去してクリアにしてください',
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * シャープ化
   */
  static async sharpenImage(
    inputImage: string,
    intensity: number = 50
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像をシャープにしてください。強度: ${intensity}%`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * スムージング
   */
  static async smoothImage(
    inputImage: string,
    intensity: number = 50
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像をスムーズにしてください。強度: ${intensity}%`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * アートスタイル変換
   */
  static async convertToArtStyle(
    inputImage: string,
    artStyle: string = '油絵風'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像を${artStyle}に変換してください`,
      images: [inputImage],
      mode: 'style-transfer',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 季節変換
   */
  static async convertSeason(
    inputImage: string,
    season: string = '春'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像を${season}の雰囲気に変換してください`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 時間帯変換
   */
  static async convertTimeOfDay(
    inputImage: string,
    timeOfDay: string = '夕日'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像を${timeOfDay}の雰囲気に変換してください`,
      images: [inputImage],
      mode: 'image-edit',
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * アスペクト比変更
   */
  static async changeAspectRatio(
    inputImage: string,
    aspectRatio: string = '16:9'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: `画像のアスペクト比を${aspectRatio}に変更してください`,
      images: [inputImage],
      mode: 'image-edit',
      aspectRatio,
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * 解像度向上
   */
  static async upscaleImage(
    inputImage: string,
    targetSize: string = '2048x2048'
  ): Promise<GenerateImageResponse> {
    return this.generateImage({
      prompt: '画像の解像度を向上させて高品質にしてください',
      images: [inputImage],
      mode: 'image-edit',
      aspectRatio: targetSize,
      generateImage: true,
      enablePromptEnhancement: true
    });
  }

  /**
   * バッチ処理
   */
  static async batchProcess(
    images: string[],
    operation: string,
    parameters: Record<string, any> = {}
  ): Promise<GenerateImageResponse[]> {
    const promises = images.map(image => 
      this.generateImage({
        prompt: operation,
        images: [image],
        mode: 'image-edit',
        generateImage: true,
        enablePromptEnhancement: true,
        ...parameters
      })
    );

    return Promise.all(promises);
  }

  /**
   * エラーハンドリング付き画像生成
   */
  static async generateImageWithRetry(
    request: GenerateImageRequest,
    maxRetries: number = 3
  ): Promise<GenerateImageResponse> {
    let lastError: string | undefined;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const result = await this.generateImage(request);
        
        if (result.success) {
          return result;
        }
        
        lastError = result.error;
        
        // 最後の試行でない場合は少し待ってから再試行
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
      } catch (error) {
        lastError = error instanceof Error ? error.message : 'Unknown error occurred';
        
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, 1000 * attempt));
        }
      }
    }

    return {
      success: false,
      error: `Failed after ${maxRetries} attempts. Last error: ${lastError}`
    };
  }
}

// シングルトンインスタンス
export const imageGenerationService = new ImageGenerationService();

export default imageGenerationService;
