import React, { useState } from 'react';
import { TextGenerator, Translator, Summarizer } from '../../plugins/gemini-text';
import { TextToSpeech, SpeechToText, VoiceSelector } from '../../plugins/gemini-speech';
import { EmbeddingGenerator } from '../../plugins/gemini-embeddings';

export const DevIndexPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: '概要' },
    { id: 'text', label: 'テキスト生成' },
    { id: 'speech', label: '音声処理' },
    { id: 'embeddings', label: 'エンベディング' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* ヘッダー */}
      <div className="bg-card shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-foreground">AI開発ツール</h1>
              <p className="text-sm text-foreground font-medium">開発・テスト用ページ</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border border-primary text-primary">
                DEV MODE
              </span>
              <a 
                href="/app" 
                className="text-sm text-foreground-600 hover:text-foreground-800"
              >
                メインページに戻る
              </a>
            </div>
          </div>
        </div>
      </div>
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          {/* タブナビゲーション */}
          <div className="flex justify-center mb-8">
            <div className="bg-card rounded-lg shadow-md p-1">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2 rounded-md transition-colors font-semibold ${
                    activeTab === tab.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground hover:text-muted-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

        {/* 概要タブ */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-card rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold mb-4 text-foreground">AIツール開発</h2>
              <p className="text-foreground mb-6 font-medium">
                Gemini AI機能のテスト用ページです。<br />
                対応するエッジファンクションをデプロイすると動作します。
              </p>
            </div>

            {/* 環境変数チェック */}
            <div className="bg-card rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold mb-4 text-foreground">環境変数チェック</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                  <span className="font-bold text-foreground">VITE_SUPABASE_URL</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    import.meta.env.VITE_SUPABASE_URL 
                      ? 'bg-green-500/10 text-green-600 dark:text-green-400' 
                      : 'bg-red-500/10 text-red-600 dark:text-red-400'
                  }`}>
                    {import.meta.env.VITE_SUPABASE_URL ? '✅ 設定済み' : '❌ 未設定'}
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-muted rounded-md">
                  <span className="font-bold text-foreground">VITE_SUPABASE_ANON_KEY</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    import.meta.env.VITE_SUPABASE_ANON_KEY 
                      ? 'bg-green-500/10 text-green-600 dark:text-green-400' 
                      : 'bg-red-500/10 text-red-600 dark:text-red-400'
                  }`}>
                    {import.meta.env.VITE_SUPABASE_ANON_KEY ? '✅ 設定済み' : '❌ 未設定'}
                  </span>
                </div>
              </div>
              
              <div className="mt-4 p-4 bg-muted rounded-md">
                <h4 className="font-medium text-foreground mb-2">APIキー設定</h4>
                <p className="text-sm text-muted-foreground mb-2">
                  GEMINI_API_KEYはSupabaseエッジファンクション側で設定します：
                </p>
                <code className="block p-2 bg-background text-foreground rounded text-sm">
                  supabase secrets set GEMINI_API_KEY=your_api_key_here
                </code>
              </div>
            </div>

            {/* 実装済みプラグイン */}
            <div className="bg-card rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold mb-4 text-foreground">実装済みプラグイン</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-bold mb-2 text-foreground">🤖 Gemini Text</h4>
                  <ul className="text-sm text-foreground space-y-1 font-medium">
                    <li>• テキスト生成</li>
                    <li>• 翻訳</li>
                    <li>• 要約</li>
                  </ul>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-bold mb-2 text-foreground">🎤 Gemini Speech</h4>
                  <ul className="text-sm text-foreground space-y-1 font-medium">
                    <li>• Text-to-Speech</li>
                    <li>• Speech-to-Text</li>
                    <li>• 音声選択</li>
                  </ul>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <h4 className="font-bold mb-2 text-foreground">🔍 Gemini Embeddings</h4>
                  <ul className="text-sm text-foreground space-y-1 font-medium">
                    <li>• エンベディング生成</li>
                    <li>• 類似度検索</li>
                    <li>• バッチ処理</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* テキスト生成タブ */}
        {activeTab === 'text' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <TextGenerator onGenerate={(result) => console.log('Text result:', result)} />
            <Translator onTranslate={(result) => console.log('Translate result:', result)} />
            <div className="lg:col-span-2">
              <Summarizer onSummarize={(result) => console.log('Summarize result:', result)} />
            </div>
          </div>
        )}

        {/* 音声処理タブ */}
        {activeTab === 'speech' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <TextToSpeech onGenerate={(result) => console.log('TTS result:', result)} />
            <SpeechToText onTranscribe={(result) => console.log('STT result:', result)} />
            <div className="lg:col-span-2">
              <div className="p-6 bg-card rounded-lg shadow-md">
                <h3 className="text-lg font-medium mb-4 text-foreground">音声選択テスト</h3>
                <VoiceSelector 
                  value="kore" 
                  onChange={(value) => console.log('Voice changed:', value)}
                  language="ja"
                  showGenderFilter={true}
                />
              </div>
            </div>
          </div>
        )}

        {/* エンベディングタブ */}
        {activeTab === 'embeddings' && (
          <div className="lg:col-span-2">
            <EmbeddingGenerator 
              onGenerate={(result) => console.log('Embedding result:', result)}
              onSearch={(result) => console.log('Search result:', result)}
            />
          </div>
        )}
        </div>
      </main>
    </div>
  );
};

export default DevIndexPage;
