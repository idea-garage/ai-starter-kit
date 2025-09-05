// プリセットの基本インターフェース
export interface PresetOption {
  id: string;
  label: string;
  prompt: string;
  category: string;
  description?: string;
  tags?: string[];
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

// 画像編集用プリセット
export const IMAGE_EDIT_PRESETS: PresetOption[] = [
  // 背景系
  {
    id: 'bg-blur',
    label: '背景ぼかし',
    prompt: '背景をぼかして、主題を際立たせる',
    category: 'background',
    description: '背景をぼかして人物やオブジェクトを際立たせる',
    tags: ['背景', 'ぼかし', '主題強調']
  },
  {
    id: 'bg-change',
    label: '背景変更',
    prompt: '背景を美しい自然風景に変更',
    category: 'background',
    description: '背景を別の風景やシーンに置き換える',
    tags: ['背景', '風景', '置き換え']
  },
  {
    id: 'bg-remove',
    label: '背景削除',
    prompt: '背景を完全に削除して透明にする',
    category: 'background',
    description: '背景を削除して透明な背景にする',
    tags: ['背景', '削除', '透明']
  },
  {
    id: 'bg-darken',
    label: '背景暗く',
    prompt: '背景を暗くしてドラマチックな雰囲気にする',
    category: 'background',
    description: '背景を暗くしてドラマチックな効果を出す',
    tags: ['背景', '暗く', 'ドラマチック']
  },
  
  // オブジェクト系
  {
    id: 'obj-remove',
    label: '不要物削除',
    prompt: '画像内の不要な物やゴミを削除',
    category: 'object',
    description: '画像から不要なオブジェクトを除去する',
    tags: ['オブジェクト', '削除', 'クリーンアップ']
  },
  {
    id: 'obj-add',
    label: '物を追加',
    prompt: '適切な場所に装飾的な要素を追加',
    category: 'object',
    description: '画像に装飾的な要素を追加する',
    tags: ['オブジェクト', '追加', '装飾']
  },
  {
    id: 'obj-move',
    label: '位置調整',
    prompt: '主要なオブジェクトの位置を調整',
    category: 'object',
    description: 'オブジェクトの位置や配置を調整する',
    tags: ['オブジェクト', '位置', '配置']
  },
  
  // 色系
  {
    id: 'color-vibrant',
    label: '色鮮やか',
    prompt: '色を鮮やかで生き生きとしたものにする',
    category: 'color',
    description: '色を鮮やかで生き生きとしたものにする',
    tags: ['色', '鮮やか', '生き生き']
  },
  {
    id: 'color-monochrome',
    label: 'モノクロ化',
    prompt: '画像をモノクロに変換',
    category: 'color',
    description: '画像をモノクロ（白黒）に変換する',
    tags: ['色', 'モノクロ', '白黒']
  },
  {
    id: 'color-warm',
    label: '色調整',
    prompt: '色合いを暖かく、自然な見た目にする',
    category: 'color',
    description: '色合いを暖かく、自然な見た目にする',
    tags: ['色', '暖かい', '自然']
  },
  {
    id: 'color-contrast',
    label: 'コントラスト強化',
    prompt: 'コントラストを強化して立体感を出す',
    category: 'color',
    description: 'コントラストを強化して立体感を出す',
    tags: ['色', 'コントラスト', '立体感']
  },
  
  // 照明系
  {
    id: 'light-enhance',
    label: '照明強化',
    prompt: '照明を明るく、自然な光にする',
    category: 'lighting',
    description: '照明を明るく、自然な光にする',
    tags: ['照明', '明るい', '自然']
  },
  {
    id: 'light-shadow',
    label: '影調整',
    prompt: '影を自然で美しいものにする',
    category: 'lighting',
    description: '影を自然で美しいものにする',
    tags: ['照明', '影', '自然']
  },
  {
    id: 'light-sunset',
    label: '夕日効果',
    prompt: '夕日の暖かい光の効果を追加',
    category: 'lighting',
    description: '夕日の暖かい光の効果を追加する',
    tags: ['照明', '夕日', '暖かい']
  },
  
  // スタイル系
  {
    id: 'style-artistic',
    label: 'アート風',
    prompt: 'アート性の高い、創造的なスタイルに変換',
    category: 'style',
    description: 'アート性の高い、創造的なスタイルに変換する',
    tags: ['スタイル', 'アート', '創造的']
  },
  {
    id: 'style-photographic',
    label: '写真風',
    prompt: 'プロの写真のような高品質な見た目にする',
    category: 'style',
    description: 'プロの写真のような高品質な見た目にする',
    tags: ['スタイル', '写真', '高品質']
  },
  {
    id: 'style-vintage',
    label: 'ビンテージ風',
    prompt: 'レトロでビンテージな雰囲気にする',
    category: 'style',
    description: 'レトロでビンテージな雰囲気にする',
    tags: ['スタイル', 'ビンテージ', 'レトロ']
  }
];

// カテゴリ別にグループ化
export const GROUPED_EDIT_PRESETS = {
  background: IMAGE_EDIT_PRESETS.filter(p => p.category === 'background'),
  object: IMAGE_EDIT_PRESETS.filter(p => p.category === 'object'),
  color: IMAGE_EDIT_PRESETS.filter(p => p.category === 'color'),
  lighting: IMAGE_EDIT_PRESETS.filter(p => p.category === 'lighting'),
  style: IMAGE_EDIT_PRESETS.filter(p => p.category === 'style')
};

// カテゴリ表示名の取得
export const getCategoryDisplayName = (category: string): string => {
  const names = {
    background: '背景編集',
    object: 'オブジェクト編集',
    color: '色・スタイル',
    lighting: '照明・影',
    style: 'アートスタイル'
  };
  return names[category as keyof typeof names] || category;
};

// 他の機能用プリセットも定義可能
export const STYLE_PRESETS: PresetOption[] = [
  {
    id: 'style-photoreal',
    label: 'フォトリアル',
    prompt: 'フォトリアルな高品質な画像',
    category: 'style',
    description: '現実的な高品質な画像スタイル',
    tags: ['スタイル', 'フォトリアル', '高品質']
  },
  {
    id: 'style-artistic',
    label: 'アート風',
    prompt: 'アート性の高い創造的なスタイル',
    category: 'style',
    description: 'アート性の高い創造的なスタイル',
    tags: ['スタイル', 'アート', '創造的']
  },
  {
    id: 'style-sketch',
    label: 'スケッチ',
    prompt: 'スケッチ風の線画スタイル',
    category: 'style',
    description: 'スケッチ風の線画スタイル',
    tags: ['スタイル', 'スケッチ', '線画']
  },
  {
    id: 'style-oil-painting',
    label: '油絵',
    prompt: '油絵のような重厚なアートスタイル',
    category: 'style',
    description: '油絵のような重厚なアートスタイル',
    tags: ['スタイル', '油絵', '重厚']
  },
  {
    id: 'style-watercolor',
    label: '水彩画',
    prompt: '水彩画のような繊細で美しいスタイル',
    category: 'style',
    description: '水彩画のような繊細で美しいスタイル',
    tags: ['スタイル', '水彩画', '繊細']
  }
];