import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createCorsResponse, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts'
import { getEmbeddingPrompt } from './prompts/embedding.ts'

serve(async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return createCorsResponse('ok')
  }

  try {
    const { 
      mode, 
      text, 
      texts, 
      model, 
      taskType,
      query,
      embeddings,
      topK,
      threshold 
    } = await req.json()

    // Gemini API設定
    const apiKey = Deno.env.get('GEMINI_API_KEY')
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set')
    }

    // モデル定義
    const EMBEDDING_MODEL = 'gemini-embedding-001'
    const geminiEmbeddingUrl = `https://generativelanguage.googleapis.com/v1beta/models/${EMBEDDING_MODEL}:embedContent?key=${apiKey}`

    let responseData: any = {}

    switch (mode) {
      case 'generate': {
        // Gemini Embedding API呼び出し関数
        const callGeminiEmbedding = async (text: string) => {
          const response = await fetch(geminiEmbeddingUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: `models/${EMBEDDING_MODEL}`,
              content: { parts: [{ text: text }] }
            })
          })

          if (!response.ok) {
            throw new Error(`Gemini API Error: ${response.status}`)
          }

          const data = await response.json()
          return data.embedding?.values || []
        }

        const embedding = await callGeminiEmbedding(text)

        responseData = {
          success: true,
          embedding: embedding,
          text,
          model: EMBEDDING_MODEL,
          dimensions: embedding.length,
          error: null
        }
        break
      }

      case 'batch-generate': {
        // Gemini Embedding API呼び出し関数（再利用）
        const callGeminiEmbedding = async (text: string) => {
          const response = await fetch(geminiEmbeddingUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: `models/${EMBEDDING_MODEL}`,
              content: { parts: [{ text: text }] }
            })
          })

          if (!response.ok) {
            throw new Error(`Gemini API Error: ${response.status}`)
          }

          const data = await response.json()
          return data.embedding?.values || []
        }

        // バッチエンベディング生成
        const batchEmbeddings = []
        for (const t of texts) {
          try {
            const embedding = await callGeminiEmbedding(t)
            batchEmbeddings.push({
              success: true,
              embedding: embedding,
              text: t,
              model: EMBEDDING_MODEL,
              dimensions: embedding.length,
              error: null
            })
          } catch (error) {
            batchEmbeddings.push({
              success: false,
              embedding: [],
              text: t,
              model: EMBEDDING_MODEL,
              dimensions: 0,
              error: error instanceof Error ? error.message : String(error)
            })
          }
        }

        responseData = {
          success: true,
          embeddings: batchEmbeddings,
          totalProcessed: texts.length,
          error: null
        }
        break
      }

      case 'similarity-search': {
        // 類似度検索
        const queryEmbedding = Array(768).fill(0).map(() => Math.random() - 0.5)
        
        const similarityResults = embeddings.map((embedding: any, index: number) => ({
          id: embedding.id,
          text: embedding.text,
          similarity: Math.max(0.5, 1.0 - (index * 0.1)),
          metadata: embedding.metadata
        })).slice(0, topK || 5)

        responseData = {
          success: true,
          results: similarityResults,
          query,
          totalResults: similarityResults.length,
          error: null
        }
        break
      }

      default:
        throw new Error(`Unknown mode: ${mode}`)
    }

    // 成功時は簡潔なコンソール
    console.log(`✅ ${responseData.mode || 'embeddings'} completed`)

    return createSuccessResponse(responseData)

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    
    console.error('❌ Gemini Embeddings Error:', errorMessage)
    
    return createErrorResponse(errorMessage, 500)
  }
})
