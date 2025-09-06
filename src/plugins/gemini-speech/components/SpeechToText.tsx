import React, { useState, useRef, useEffect } from 'react';
import { SpeechToTextRequest, SpeechGenerationResponse } from '../types/speech-generation';
import { SpeechGenerationService } from '../services/speech-generation.service';

interface SpeechToTextProps {
  onTranscribe?: (response: SpeechGenerationResponse) => void;
  className?: string;
}

export const SpeechToText: React.FC<SpeechToTextProps> = ({ 
  onTranscribe, 
  className = '' 
}) => {
  const [language, setLanguage] = useState('ja');
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [result, setResult] = useState<SpeechGenerationResponse | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const speechService = useRef(new SpeechGenerationService());

  // コンポーネントのクリーンアップ
  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      // 既に録音中の場合は何もしない
      if (isRecording) {
        return;
      }

      // 前回の録音が残っている場合は停止
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
        // 停止を待つ
        await new Promise(resolve => setTimeout(resolve, 100));
      }

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // MP3形式で録音（ブラウザサポートに応じてフォールバック）
      let mimeType = 'audio/mp3';
      if (!MediaRecorder.isTypeSupported('audio/mp3')) {
        mimeType = 'audio/webm';
        console.log('MP3 not supported, using WebM');
      }
      
      const mediaRecorder = new MediaRecorder(stream, { mimeType });
      mediaRecorderRef.current = mediaRecorder;
      
      // 音声チャンクを完全にリセット
      audioChunksRef.current = [];
      
      // 前回の音声Blobもクリア
      setAudioBlob(null);
      setResult(null);

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: mimeType });
        setAudioBlob(audioBlob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Recording error:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      
      // MediaRecorderの参照をクリア
      mediaRecorderRef.current = null;
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 音声ファイルかチェック
    if (!file.type.startsWith('audio/')) {
      alert('音声ファイルを選択してください。');
      return;
    }

    // ファイルサイズチェック（10MB制限）
    if (file.size > 10 * 1024 * 1024) {
      alert('ファイルサイズは10MB以下にしてください。');
      return;
    }

    setAudioBlob(file);
    setUploadedFileName(file.name);
    setResult(null);
  };

  const clearAudio = () => {
    setAudioBlob(null);
    setUploadedFileName('');
    setResult(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      // 簡単なフィードバック（必要に応じてトーストに変更可能）
      alert('クリップボードにコピーしました');
    } catch (error) {
      console.error('コピーに失敗しました:', error);
    }
  };

  const handleTranscribe = async () => {
    if (!audioBlob) return;

    setIsTranscribing(true);
    
    try {
      // 音声データの検証
      console.log('Audio blob size:', audioBlob.size, 'bytes');
      console.log('Audio blob type:', audioBlob.type);
      
      // 音声データを安全にBase64変換
      const arrayBuffer = await audioBlob.arrayBuffer();
      const uint8Array = new Uint8Array(arrayBuffer);
      
      console.log('Array buffer size:', arrayBuffer.byteLength, 'bytes');
      
      // チャンクに分けて変換（大きな配列を安全に処理）
      let binaryString = '';
      const chunkSize = 8192; // 8KB chunks
      
      for (let i = 0; i < uint8Array.length; i += chunkSize) {
        const chunk = uint8Array.slice(i, i + chunkSize);
        binaryString += String.fromCharCode(...chunk);
      }
      
      const base64Audio = btoa(binaryString);
      console.log('Base64 audio length:', base64Audio.length, 'characters');
      console.log('Base64 audio preview:', base64Audio.substring(0, 100) + '...');

      // 実際の音声フォーマットを取得
      const actualFormat = audioBlob.type.includes('mp3') ? 'mp3' : 
                          audioBlob.type.includes('webm') ? 'webm' : 'wav';
      
      // SpeechToTextRequestを作成して直接呼び出し
      const request: SpeechToTextRequest = {
        audioData: base64Audio,
        language,
        format: actualFormat as 'wav' | 'mp3' | 'ogg' | 'webm',
        sampleRate: 44100
      };

      console.log('Sending request:', { language, format: actualFormat, sampleRate: 44100 });
      const response = await speechService.current.speechToText(request);
      
      console.log('Received response:', response);
      setResult(response);
      onTranscribe?.(response);
    } catch (error) {
      console.error('Transcription error:', error);
      const errorResponse: SpeechGenerationResponse = {
        success: false,
        mode: 'stt',
        error: '文字起こしに失敗しました'
      };
      setResult(errorResponse);
    } finally {
      setIsTranscribing(false);
    }
  };

  return (
    <div className={`p-6 bg-card rounded-lg shadow-md ${className}`}>
      <h2 className="text-xl font-bold mb-4 text-foreground">Speech-to-Text</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2 text-foreground">言語</label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full p-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent bg-background text-foreground"
          >
            <option value="ja">日本語</option>
            <option value="en">English</option>
            <option value="zh">中文</option>
            <option value="ko">한국어</option>
          </select>
        </div>

        {/* ファイル選択と録音開始 */}
        <div className="flex gap-2">
          <div className="flex-1">
            <label className="block text-sm font-medium text-foreground mb-2">音声ファイル選択</label>
            <div className="flex gap-2">
              {!audioBlob ? (
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleFileUpload}
                  className="flex-1 p-2 border border-input rounded-md bg-background text-foreground file:mr-4 file:py-1 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                />
              ) : (
                <div className="flex-1 flex items-center justify-between p-2 border border-input rounded-md bg-background">
                  <span className="text-sm text-foreground truncate">{uploadedFileName}</span>
                  <button
                    onClick={clearAudio}
                    className="px-2 py-1 text-muted-foreground hover:text-foreground"
                    title="クリア"
                  >
                    ✗
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1">
            <label className="block text-sm font-medium text-foreground mb-2">録音</label>
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-full py-2 px-4 rounded-md ${
                isRecording 
                  ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90' 
                  : 'bg-primary text-primary-foreground hover:bg-primary/90'
              }`}
            >
              {isRecording ? '録音停止' : '録音開始'}
            </button>
          </div>
        </div>

        {audioBlob && (
          <div className="p-4 bg-muted rounded-md">
            <h3 className="font-medium mb-2 text-foreground">
              {uploadedFileName ? 'アップロード済み音声' : '録音済み音声'}
            </h3>
            <audio controls className="w-full">
              <source src={URL.createObjectURL(audioBlob)} type={audioBlob.type} />
            </audio>
          </div>
        )}

        {/* 文字起こしボタン */}
        <div className="flex justify-center">
          <button
            onClick={handleTranscribe}
            disabled={isTranscribing || !audioBlob}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed font-medium"
          >
            {isTranscribing ? '文字起こし中...' : '文字起こし'}
          </button>
        </div>

        {result && (
          <div className="mt-4 p-4 bg-muted rounded-md">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-medium text-foreground">文字起こし結果</h3>
              {result.success && result.text && (
                <button
                  onClick={() => copyToClipboard(result.text!)}
                  className="px-3 py-1 text-sm bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                >
                  コピー
                </button>
              )}
            </div>
            {result.success ? (
              <p className="whitespace-pre-wrap text-foreground">{result.text}</p>
            ) : (
              <p className="text-red-600">エラー: {result.error}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SpeechToText;
