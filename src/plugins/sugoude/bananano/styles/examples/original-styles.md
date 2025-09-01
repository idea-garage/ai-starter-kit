# オリジナルスタイル（参考例）

## BanananoMain.tsx
```tsx
// アニメーション背景
<div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
  <div className="absolute top-16 left-16 w-24 h-24 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-full blur-lg animate-pulse"></div>
  <div className="absolute top-32 right-24 w-20 h-20 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-full blur-md animate-bounce"></div>
  <div className="absolute bottom-24 left-1/3 w-32 h-32 bg-gradient-to-r from-indigo-400/15 to-blue-400/15 rounded-full blur-xl animate-pulse"></div>
  <div className="absolute bottom-16 right-16 w-20 h-20 bg-gradient-to-r from-cyan-400/20 to-teal-400/20 rounded-full blur-lg animate-bounce"></div>
</div>
```

## BanananoHeader.tsx
```tsx
// グラデーションテキスト
<h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
  <Banana className="inline-block mr-2 w-10 h-10 text-white bg-yellow-300 rounded-sm p-1" />
  Bananano AI - 汎用ツール
</h1>

// ナビゲーション
<button className={`px-3 py-2 font-medium transition-all duration-300 text-sm ${
  currentPage === 'tool-selection'
    ? 'text-blue-600 border-b-2 border-blue-600'
    : 'text-gray-500 border-b-2 border-transparent hover:text-gray-700 hover:border-gray-300'
}`}>
```

## ToolSelector.tsx
```tsx
// カテゴリ選択
<div className="flex bg-gray-100 rounded-full p-1 border border-gray-200">
  <button className={`relative group px-4 py-2 rounded-full font-medium transition-all duration-200 text-sm ${
    activeCategory === category.id
      ? 'bg-white text-gray-800 shadow-sm'
      : 'text-gray-600 hover:text-gray-700'
  }`}>
    {activeCategory === category.id && (
      <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg blur-md opacity-20"></div>
    )}
    <span className="relative z-10">{category.label}</span>
  </button>
</div>

// ツールカード
<button className={`relative group p-4 rounded-lg transition-all duration-300 text-left ${
  selectedTool.id === tool.id
    ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25'
    : 'bg-white/70 hover:bg-white/90 hover:shadow-md'
} border-2 ${
  selectedTool.id === tool.id ? 'border-transparent' : 'border-gray-200/50'
}`}>
  {selectedTool.id === tool.id && (
    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg blur-md opacity-50 animate-pulse"></div>
  )}
</button>
```

## 特徴
- グラデーション背景とアニメーション
- 複雑なカラーリングとエフェクト
- カスタムスタイリング
- プラグイン固有のデザイン
