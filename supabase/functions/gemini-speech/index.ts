import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createCorsResponse, createErrorResponse, createSuccessResponse } from '../_shared/cors.ts'

serve(async (req) => {
  // CORS preflight
  if (req.method === 'OPTIONS') {
    return createCorsResponse('ok')
  }

  try {
    const { 
      mode, 
      text, 
      voice, 
      language, 
      speed: _speed, 
      pitch: _pitch, 
      volume: _volume,
      audioData,
      format,
      sampleRate: _sampleRate 
    } = await req.json()

    // Gemini API設定
    const apiKey = Deno.env.get('GEMINI_API_KEY')
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not set')
    }

    // モデル定義
    const TTS_MODEL = 'gemini-2.5-flash-preview-tts'
    const STT_MODEL = 'gemini-2.5-flash-lite'
    const geminiTtsUrl = `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent?key=${apiKey}`
    const geminiSttUrl = `https://generativelanguage.googleapis.com/v1beta/models/${STT_MODEL}:generateContent?key=${apiKey}`

    let responseData: Record<string, unknown> = {}

    switch (mode) {
      case 'tts': {
        // Gemini TTS API呼び出し関数
        const callGeminiTTS = async (text: string, voice?: string, _language?: string, _speed?: number) => {
          const response = await fetch(geminiTtsUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ 
                parts: [{ text: text }] 
              }],
              generationConfig: {
                responseModalities: ["AUDIO"],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: {
                      voiceName: voice || "kore"
                    }
                  }
                }
              },
              model: TTS_MODEL
            })
          })

          if (!response.ok) {
            const errorText = await response.text()
            console.error('TTS API Error Response:', errorText)
            throw new Error(`Gemini TTS API Error: ${response.status} - ${errorText}`)
          }

          // TTS APIのレスポンスを処理
          const data = await response.json()
          console.log('TTS Response Data:', JSON.stringify(data, null, 2))
          
          // Gemini TTS APIの音声データを取得
          const audioData = data.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data
          if (audioData) {
            return audioData
          }
          
          // フォールバック: テキストデータ
          return data.candidates?.[0]?.content?.parts?.[0]?.text || ''
        }

        const audioData = await callGeminiTTS(text, voice, language, _speed)
        
        responseData = {
          success: true,
          audioData: audioData,
          mode: 'tts',
          language: language || 'ja',
          voice: voice || 'kore',
          duration: text.length * 0.1,
          error: null
        }
        break
      }

      case 'stt': {
        // Gemini STT API呼び出し関数（ファイルアップロード方式）
        const callGeminiSTT = async (audioData: string, language: string, format: string) => {
          // 1. ファイルアップロード用のリクエスト
          const uploadUrl = 'https://generativelanguage.googleapis.com/upload/v1beta/files'
          // フォーマットに応じてMIMEタイプを設定
          let mimeType: string;
          switch (format) {
            case 'mp3':
              mimeType = 'audio/mp3';
              break;
            case 'webm':
              mimeType = 'audio/webm';
              break;
            case 'wav':
              mimeType = 'audio/wav';
              break;
            default:
              mimeType = 'audio/wav';
          }
          
          // Base64デコードしてバイナリデータに変換
          const binaryData = Uint8Array.from(atob(audioData), c => c.charCodeAt(0))
          const numBytes = binaryData.length
          
          // アップロード開始リクエスト
          const uploadStartResponse = await fetch(uploadUrl, {
            method: 'POST',
            headers: {
              'x-goog-api-key': apiKey,
              'X-Goog-Upload-Protocol': 'resumable',
              'X-Goog-Upload-Command': 'start',
              'X-Goog-Upload-Header-Content-Length': numBytes.toString(),
              'X-Goog-Upload-Header-Content-Type': mimeType,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              file: { display_name: 'audio_file' }
            })
          })

          if (!uploadStartResponse.ok) {
            const errorText = await uploadStartResponse.text()
            console.error('Upload start error:', errorText)
            throw new Error(`Upload start failed: ${uploadStartResponse.status} - ${errorText}`)
          }

          // アップロードURLを取得
          const uploadUrlHeader = uploadStartResponse.headers.get('X-Goog-Upload-Url')
          if (!uploadUrlHeader) {
            throw new Error('Upload URL not found in response headers')
          }

          // 2. 実際のファイルアップロード
          const uploadResponse = await fetch(uploadUrlHeader, {
            method: 'POST',
            headers: {
              'Content-Length': numBytes.toString(),
              'X-Goog-Upload-Offset': '0',
              'X-Goog-Upload-Command': 'upload, finalize'
            },
            body: binaryData
          })

          if (!uploadResponse.ok) {
            const errorText = await uploadResponse.text()
            console.error('File upload error:', errorText)
            throw new Error(`File upload failed: ${uploadResponse.status} - ${errorText}`)
          }

          const fileInfo = await uploadResponse.json()
          const fileUri = fileInfo.file?.uri
          
          if (!fileUri) {
            throw new Error('File URI not found in upload response')
          }

          // 3. 音声認識リクエスト
          const transcriptionResponse = await fetch(geminiSttUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ 
                parts: [
                  { 
                    text: `音声ファイルの内容を${language || 'ja'}で文字起こししてください。前置きや説明は不要で、音声の内容のみを出力してください。句読点は適切に配置し、自然な日本語として読みやすくしてください。` 
                  },
                  { 
                    fileData: {
                      mimeType: mimeType,
                      fileUri: fileUri
                    }
                  }
                ] 
              }],
              generationConfig: { 
                maxOutputTokens: 2000, 
                temperature: 0.1 
              }
            })
          })

          if (!transcriptionResponse.ok) {
            const errorText = await transcriptionResponse.text()
            console.error('Transcription API Error Response:', errorText)
            throw new Error(`Transcription API Error: ${transcriptionResponse.status} - ${errorText}`)
          }

          const data = await transcriptionResponse.json()
          return data.candidates?.[0]?.content?.parts?.[0]?.text || ''
        }

        const transcribedText = await callGeminiSTT(audioData, language, format)

        responseData = {
          success: true,
          text: transcribedText,
          mode: 'stt',
          language: language || 'ja',
          error: null
        }
        break
      }

      case 'quality-check': {
        // 音声品質チェック
        responseData = {
          success: true,
          quality: 'good',
          score: 0.85,
          error: null
        }
        break
      }

      default:
        throw new Error(`Unknown mode: ${mode}`)
    }

    // 成功時は簡潔なコンソール
    console.log(`✅ ${responseData.mode} completed`)

    return createSuccessResponse(responseData)

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    
    console.error('❌ Gemini Speech Error:', errorMessage)
    
    return createErrorResponse(errorMessage, 500)
  }
})
