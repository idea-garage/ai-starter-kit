import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

interface GenerateImageRequest {
  prompt: string;
  images?: string[]; // Base64 encoded images
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const geminiApiKey = Deno.env.get('GEMINI_API_KEY');
    if (!geminiApiKey) {
      throw new Error('GEMINI_API_KEY not configured');
    }

    const { prompt, images }: GenerateImageRequest = await req.json();
    
    if (!prompt) {
      return new Response(
        JSON.stringify({ error: 'Prompt is required' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    console.log('Generating image with Gemini for prompt:', prompt);
    console.log('Number of images provided:', images?.length || 0);

    // Prepare the request body for Gemini
    const parts = [
      {
        text: `You are an expert at creating detailed image generation prompts. Based on the user's input "${prompt}" ${images?.length ? 'and the provided images' : ''}, create an enhanced, detailed prompt for image generation that would create a stunning visual. Be specific about style, composition, colors, and artistic elements. Return only the enhanced prompt, no other text.`
      }
    ];

    // Add images if provided
    if (images && images.length > 0) {
      for (const imageBase64 of images) {
        // Remove data:image/... prefix if present
        const cleanBase64 = imageBase64.replace(/^data:image\/[^;]+;base64,/, '');
        parts.push({
          inline_data: {
            mime_type: "image/jpeg", // Assume JPEG, could be enhanced to detect
            data: cleanBase64
          }
        });
      }
    }

    // Call Gemini API to enhance the prompt
    const geminiResponse = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${geminiApiKey}`,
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
            temperature: 0.7,
            topK: 40,
            topP: 0.95,
            maxOutputTokens: 1024,
          }
        }),
      }
    );

    if (!geminiResponse.ok) {
      const errorData = await geminiResponse.text();
      console.error('Gemini API error:', errorData);
      throw new Error(`Gemini API error: ${geminiResponse.status}`);
    }

    const geminiData = await geminiResponse.json();
    console.log('Gemini response:', geminiData);

    const enhancedPrompt = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!enhancedPrompt) {
      throw new Error('Failed to generate enhanced prompt from Gemini');
    }

    // Note: Gemini doesn't generate images, only text
    // For actual image generation, you'd need to use another service like DALL-E, Midjourney API, etc.
    return new Response(
      JSON.stringify({ 
        success: true,
        enhancedPrompt: enhancedPrompt.trim(),
        originalPrompt: prompt,
        message: 'Enhanced prompt generated successfully. Note: This function uses Gemini to enhance prompts, not generate images. You would need to use the enhanced prompt with an image generation service like DALL-E.'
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