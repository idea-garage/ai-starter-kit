import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createCorsResponse, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts'
import { getTextGenerationPrompt } from './prompts/text-generation.ts'
import { getTranslationPrompt } from './prompts/translation.ts'
import { getSummarizationPrompt } from './prompts/summarization.ts'

serve(async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return createCorsResponse('ok')
  }

  try {
    const { mode, prompt, text, language, targetLanguage, sourceLanguage, style, maxLength, maxTokens, temperature } = await req.json()

    // Gemini API設定
    const apiKey = Deno.env.get('GEMINI_API_KEY')
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set')
    }

    // モデル定義
    const TEXT_MODEL = 'gemini-2.5-flash-lite'
    const geminiTextUrl = `https://generativelanguage.googleapis.com/v1beta/models/${TEXT_MODEL}:generateContent?key=${apiKey}`

    let requestPrompt = ''
    let responseData: any = {}

    switch (mode) {
      case 'text-generation': {
        requestPrompt = getTextGenerationPrompt(prompt, language)
        break
      }
      
      case 'translation': {
        requestPrompt = getTranslationPrompt(text, sourceLanguage, targetLanguage)
        break
      }
      
      case 'summarization': {
        requestPrompt = getSummarizationPrompt(text, style, language, maxLength)
        break
      }
      
      default:
        throw new Error(`Unknown mode: ${mode}`)
    }

    // Gemini API呼び出し関数
    const callGeminiTextAPI = async (prompt: string, maxTokens?: number, temperature?: number) => {
      const response = await fetch(geminiTextUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            maxOutputTokens: maxTokens || maxLength || 2048,
            temperature: temperature || 0.7,
          }
        })
      })

      if (!response.ok) {
        throw new Error(`Gemini API Error: ${response.status}`)
      }

      const data = await response.json()
      return data.candidates?.[0]?.content?.parts?.[0]?.text || ''
    }

    // 各モードでAPI呼び出し
    switch (mode) {
      case 'text-generation': {
        requestPrompt = getTextGenerationPrompt(prompt, language)
        const generatedText = await callGeminiTextAPI(requestPrompt, maxTokens, temperature)
        responseData = {
          success: true,
          text: generatedText,
          mode,
          language: language || 'ja',
          error: null
        }
        break
      }
      
      case 'translation': {
        requestPrompt = getTranslationPrompt(text, sourceLanguage, targetLanguage)
        const translatedText = await callGeminiTextAPI(requestPrompt, maxTokens, temperature)
        responseData = {
          success: true,
          text: translatedText,
          mode,
          language: targetLanguage || 'ja',
          error: null
        }
        break
      }
      
      case 'summarization': {
        requestPrompt = getSummarizationPrompt(text, style, language, maxLength)
        const summarizedText = await callGeminiTextAPI(requestPrompt, maxTokens, temperature)
        responseData = {
          success: true,
          text: summarizedText,
          mode,
          language: language || 'ja',
          error: null
        }
        break
      }
      
      default:
        throw new Error(`Unknown mode: ${mode}`)
    }

    // 成功時は簡潔なコンソール
    console.log(`✅ ${mode} completed`)

    return createSuccessResponse(responseData)

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    
    console.error('❌ Gemini Text Error:', errorMessage)
    
    return createErrorResponse(errorMessage, 500)
  }
})
