// Generate Image with Gemini
// Created by Sugoude
// v0.0.1

import "https://deno.land/x/xhr@0.1.0/mod.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, stripe-signature',
}


interface GenerateImageRequest {
  prompt: string;
  images?: string[]; // Base64 encoded images
  style?: string;
  iterations?: number;
  generateImage?: boolean;
  enablePromptEnhancement?: boolean; // プロンプト強化の有効/無効
  // 統合パラメーター
  mode?: 'text-to-image' | 'image-edit' | 'style-transfer' | 'iterative-edit' | 'text-render';
  aspectRatio?: string;
  quality?: string;
  mood?: string;
  negativePrompt?: string;
}

const GEMINI_API_KEY = Deno.env.get('GEMINI_API_KEY');
if (!GEMINI_API_KEY) throw new Error('GEMINI_API_KEY is not set');

const MODEL_FLASH_LITE = "gemini-2.5-flash-lite";
const MODEL_FLASH_IMAGE = "gemini-2.5-flash-image-preview";

// 共通の英語出力指示
const ENGLISH_OUTPUT_INSTRUCTION = "IMPORTANT: Always respond in English, regardless of the input language. ";

Deno.serve(async (req) => {

  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {

    const { prompt, images, style, iterations, generateImage, enablePromptEnhancement, mode, aspectRatio, quality, mood, negativePrompt }: GenerateImageRequest = await req.json();
    
    if (!prompt) {
      throw new Error('Prompt is required');
    }

    console.log(`Executing ${mode || 'text-to-image'} with prompt:`, prompt);
    console.log('Number of images provided:', images?.length || 0);

    let enhancedPrompt = prompt;
    let generatedImageData: string | null = null;

          // プロンプト強化が有効な場合のみ実行
      if (enablePromptEnhancement !== false) { // デフォルトはtrue
        console.log('プロンプト強化を実行中...');
        
        // モードに応じてプロンプト強化（画像なしで実行、英語で出力するように指示）
        if (mode === 'image-edit') {
          enhancedPrompt = await enhanceImageEditPrompt(prompt);
        } else if (mode === 'style-transfer') {
          enhancedPrompt = await enhanceStyleTransferPrompt(prompt, style);
        } else if (mode === 'iterative-edit') {
          enhancedPrompt = await enhanceIterativeEditPrompt(prompt, iterations);
        } else if (mode === 'text-render') {
          enhancedPrompt = await enhanceTextRenderPrompt(prompt);
        } else {
          // デフォルトのプロンプト強化
          enhancedPrompt = await enhancePrompt(prompt, mode, style, iterations, aspectRatio, quality, mood, negativePrompt);
        }
      } else {
        console.log('プロンプト強化をスキップ、元のプロンプトを使用');
      }

    // 画像生成が要求された場合
    if (generateImage) {
      console.log('Generating image with enhanced prompt:', enhancedPrompt);
      // 画像編集系のモードでは画像も渡して生成
      generatedImageData = await generateImageWithGemini(enhancedPrompt, images);
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        mode: mode || 'text-to-image',
        enhancedPrompt: enhancedPrompt.trim(),
        originalPrompt: prompt,
        generatedImage: generatedImageData,
        message: generateImage 
          ? `Image generated successfully with enhanced prompt for ${mode || 'text-to-image'} mode.`
          : `Enhanced prompt generated successfully for ${mode || 'text-to-image'} mode.`
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );

  } catch (error) {
    console.error('Error in generate-image-with-gemini function:', error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});

// 統合プロンプト強化関数
async function enhancePrompt(
  prompt: string, 
  mode?: string, 
  style?: string, 
  iterations?: number, 
  aspectRatio?: string, 
  quality?: string, 
  mood?: string, 
  negativePrompt?: string
): Promise<string> {
  const modeText = mode || 'text-to-image';
  const styleText = style ? `, style: ${style}` : '';
  const aspectText = aspectRatio ? `, aspect ratio: ${aspectRatio}` : '';
  const qualityText = quality ? `, quality: ${quality}` : '';
  const moodText = mood ? `, mood: ${mood}` : '';
  const negativeText = negativePrompt ? `, avoid: ${negativePrompt}` : '';
  const iterationText = iterations ? ` (iteration ${iterations})` : '';

  const parts: any[] = [
    {
      text: `You are an expert at creating detailed image generation prompts. Based on the user's input "${prompt}" for ${modeText} mode${styleText}${aspectText}${qualityText}${moodText}${negativeText}${iterationText}, create an enhanced, detailed prompt for image generation that would create a stunning visual. ${ENGLISH_OUTPUT_INSTRUCTION}Be specific about style, composition, colors, lighting, and artistic elements. Return only the enhanced prompt, no other text.`
    }
  ];

  const response = await generateTextWithGemini(parts);
  return response.candidates?.[0]?.content?.parts?.[0]?.text || prompt;
}

// 画像編集のプロンプト強化
async function enhanceImageEditPrompt(prompt: string): Promise<string> {
  const parts: any[] = [
    {
      text: `You are an expert at creating detailed image editing prompts. Based on the user's input "${prompt}", create an enhanced, detailed prompt for image generation that would modify the attached reference image as requested. Include phrases like "based on the attached image", "modify the existing image", or "transform the reference image" to make it clear that this is an image editing task. ${ENGLISH_OUTPUT_INSTRUCTION}Be specific about what elements to add, remove, change, or modify. Return only the enhanced prompt, no other text.`
    }
  ];

  const response = await generateTextWithGemini(parts);
  return response.candidates?.[0]?.content?.parts?.[0]?.text || prompt;
}

// スタイル転送のプロンプト強化
async function enhanceStyleTransferPrompt(prompt: string, style?: string): Promise<string> {
  const parts: any[] = [
    {
      text: `You are an expert at creating detailed style transfer prompts. Based on the user's input "${prompt}", create an enhanced, detailed prompt for image generation that would apply the style of the attached reference image. ${style ? `Focus on the style: ${style}` : ''} Include phrases like "based on the attached image style", "apply the style from the reference image", or "transform using the attached image's aesthetic". ${ENGLISH_OUTPUT_INSTRUCTION}Be specific about which elements to transfer and how to blend them. Return only the enhanced prompt, no other text.`
    }
  ];

  const response = await generateTextWithGemini(parts);
  return response.candidates?.[0]?.content?.parts?.[0]?.text || prompt;
}

// 反復的編集のプロンプト強化
async function enhanceIterativeEditPrompt(prompt: string, iterations?: number): Promise<string> {
  const parts: any[] = [
    {
      text: `You are an expert at creating detailed iterative image editing prompts. Based on the user's input "${prompt}", create an enhanced, detailed prompt for iterative image editing that would allow for step-by-step refinement. ${iterations ? `This is iteration ${iterations} of the editing process.` : ''} Include phrases like "based on the attached image", "modify the existing image", or "refine the reference image". ${ENGLISH_OUTPUT_INSTRUCTION}Be specific about what small adjustments should be made. Return only the enhanced prompt, no other text.`
    }
  ];

  const response = await generateTextWithGemini(parts);
  return response.candidates?.[0]?.content?.parts?.[0]?.text || prompt;
}

// テキストレンダリングのプロンプト強化
async function enhanceTextRenderPrompt(prompt: string): Promise<string> {
  const parts: any[] = [
    {
      text: `You are an expert at creating detailed text rendering prompts. Based on the user's input "${prompt}", create an enhanced, detailed prompt for high-fidelity text rendering that would create clear, readable text in images. ${ENGLISH_OUTPUT_INSTRUCTION}Be specific about typography, layout, contrast, and readability. Return only the enhanced prompt, no other text.`
    }
  ];

  const response = await generateTextWithGemini(parts);
  return response.candidates?.[0]?.content?.parts?.[0]?.text || prompt;
}



// Gemini API呼び出しの共通関数
async function generateTextWithGemini(parts: any[]) {
  const geminiResponse = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_FLASH_LITE}:generateContent?key=${GEMINI_API_KEY}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: parts
        }],
        generationConfig: {
          responseModalities: ["TEXT"]
        }
      }),
    }
  );

  if (!geminiResponse.ok) {
    const errorData = await geminiResponse.text();
    console.error('Gemini API error:', errorData);
    throw new Error(`Gemini API error: ${geminiResponse.status}`);
  }

  return await geminiResponse.json();
}

// 画像生成関数
async function generateImageWithGemini(prompt: string, images?: string[]): Promise<string | null> {
  try {
    const parts: any[] = [
      {
        text: prompt
      }
    ];

    // 画像がある場合は追加
    if (images && images.length > 0) {
      for (const imageBase64 of images) {
        const cleanBase64 = imageBase64.replace(/^data:image\/[^;]+;base64,/, '');
        parts.push({
          inlineData: {
            mime_type: "image/jpeg",
            data: cleanBase64
          }
        });
      }
    }

    // Gemini 2.5 Flash Imageで画像生成
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL_FLASH_IMAGE}:generateContent?key=${GEMINI_API_KEY}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: parts
          }],
          generationConfig: {
            responseModalities: ["IMAGE"]
          }
        }),
      }
    );

    if (!geminiResponse.ok) {
      const errorData = await geminiResponse.text();
      console.error('Gemini Image API error:', errorData);
      throw new Error(`Gemini Image API error: ${geminiResponse.status}`);
    }

    const responseData = await geminiResponse.json();
    console.log('Gemini Image response:', responseData);

    // エラーチェック
    if (responseData.candidates && responseData.candidates.length > 0) {
      const candidate = responseData.candidates[0];
      
      // PROHIBITED_CONTENTエラーのチェック
      if (candidate.finishReason === "PROHIBITED_CONTENT") {
        throw new Error("PROHIBITED_CONTENT");
      }
      
      if (candidate.content && candidate.content.parts) {
        // 画像データを探す
        for (const part of candidate.content.parts) {
          if (part.text) {
            console.log('Text part:', part.text);
          } else if (part.inlineData) {
            console.log('Found image part:', part.inlineData.mime_type);
            if (part.inlineData.data) {
              return part.inlineData.data;
            }
          }
        }
      }
    }

    console.error('No image data found in Gemini Image response');
    console.error('Full response structure:', JSON.stringify(responseData, null, 2));
    return null;
  } catch (error) {
    console.error('Image generation error:', error);
    return null;
  }
}

/*

supabase functions deploy generate-image-gemini

*/