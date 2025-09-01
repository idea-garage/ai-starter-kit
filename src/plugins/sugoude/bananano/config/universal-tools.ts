import { UniversalTool } from '../types/universal-tool';

// サンプル画像のパス
const SAMPLE_IMAGES = {
  product: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg',
  model: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg',
  food: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg',
  layout: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg',
  optimized: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg',
  logo: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg',
  landscape: '/src/plugins/sugoude/bananano/assets/images/placeholder.svg'
};

export const UNIVERSAL_TOOLS: UniversalTool[] = [
  // Eコマース・商品系
  {
    id: 'product-background-synthesis',
    name: '商品背景合成',
    category: 'ecommerce',
    description: '商品と背景を自然に合成して魅力的な商品画像を作成',
    icon: '🛍️',
    promptTemplate: '商品画像の背景を[自然風景/室内/オフィス/屋外]に変更し、商品を際立たせてください。強度: [強度]%',
    tags: ['画像合成', '背景変更', '商品'],
    parameters: [
      {
        id: 'intensity',
        name: '強度',
        type: 'slider',
        defaultValue: 70,
        min: 0,
        max: 100,
        step: 5,
        unit: '%'
      },
      {
        id: 'background',
        name: '背景タイプ',
        type: 'select',
        defaultValue: '自然風景',
        options: ['自然風景', '室内', 'オフィス', '屋外', 'スタジオ']
      },
      {
        id: 'lighting',
        name: '照明',
        type: 'select',
        defaultValue: '自然光',
        options: ['自然光', 'スタジオ照明', '夕日', '朝日', '室内照明']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: '自然背景合成',
        description: '商品を自然風景の背景に配置',
        inputImage: SAMPLE_IMAGES.product,
        outputImage: SAMPLE_IMAGES.product,
        prompt: '商品を自然風景の背景に配置',
        parameters: { intensity: 80, background: '自然風景', lighting: '自然光' }
      }
    ]
  },
  {
    id: 'virtual-fitting',
    name: 'きせかえ',
    category: 'ecommerce',
    description: 'モデルに衣装を着せて自然な着こなし画像を生成',
    icon: '👗',
    promptTemplate: 'モデル画像に[衣装名]を着せて、自然な着こなし画像を生成してください。体型は保持し、強度: [強度]%',
    tags: ['画像合成', '人物', 'ファッション'],
    parameters: [
      {
        id: 'intensity',
        name: '強度',
        type: 'slider',
        defaultValue: 80,
        min: 0,
        max: 100,
        step: 5,
        unit: '%'
      },
      {
        id: 'clothing',
        name: '衣装タイプ',
        type: 'select',
        defaultValue: 'カジュアル',
        options: ['カジュアル', 'ビジネス', 'フォーマル', 'スポーツ', 'アウトドア']
      },
      {
        id: 'season',
        name: '季節',
        type: 'select',
        defaultValue: '春夏',
        options: ['春夏', '秋冬', '通年']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: 'カジュアル着こなし',
        description: 'カジュアルな衣装の着こなし',
        inputImage: SAMPLE_IMAGES.model,
        outputImage: SAMPLE_IMAGES.model,
        prompt: 'カジュアルな衣装を着せて',
        parameters: { intensity: 85, clothing: 'カジュアル', season: '春夏' }
      }
    ]
  },

  // 不動産・インテリア系
  {
    id: 'room-layout',
    name: '空室レイアウト',
    category: 'realestate',
    description: '空の部屋に家具を配置した完成イメージを生成',
    icon: '🏠',
    promptTemplate: '空の部屋に[家具スタイル]の家具を配置し、[季節]の雰囲気で完成イメージを生成してください。強度: [強度]%',
    tags: ['画像生成', 'インテリア', '家具'],
    parameters: [
      {
        id: 'intensity',
        name: '強度',
        type: 'slider',
        defaultValue: 75,
        min: 0,
        max: 100,
        step: 5,
        unit: '%'
      },
      {
        id: 'furniture-style',
        name: '家具スタイル',
        type: 'select',
        defaultValue: 'モダン',
        options: ['モダン', 'クラシック', 'ミニマル', '北欧', '和風']
      },
      {
        id: 'season',
        name: '季節',
        type: 'select',
        defaultValue: '春夏',
        options: ['春夏', '秋冬', '通年']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: 'モダンなリビング',
        description: 'モダンな家具でリビングを完成',
        outputImage: SAMPLE_IMAGES.layout,
        prompt: 'モダンな家具でリビングを完成',
        parameters: { intensity: 80, 'furniture-style': 'モダン', season: '春夏' }
      }
    ]
  },

  // フード・レストラン系
  {
    id: 'food-background',
    name: '料理背景合成',
    category: 'food',
    description: '料理を美しい背景・食器と組み合わせて魅力的に',
    icon: '🍽️',
    promptTemplate: '料理画像の背景を[レストラン/家庭/屋外/特別な場所]に変更し、[季節]の雰囲気を演出してください。強度: [強度]%',
    tags: ['画像合成', '背景変更', '料理'],
    parameters: [
      {
        id: 'intensity',
        name: '強度',
        type: 'slider',
        defaultValue: 70,
        min: 0,
        max: 100,
        step: 5,
        unit: '%'
      },
      {
        id: 'setting',
        name: '設定',
        type: 'select',
        defaultValue: 'レストラン',
        options: ['レストラン', '家庭', '屋外', '特別な場所']
      },
      {
        id: 'season',
        name: '季節',
        type: 'select',
        defaultValue: '春夏',
        options: ['春夏', '秋冬', '通年']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: 'レストラン風盛り付け',
        description: '料理をレストラン風に盛り付け',
        inputImage: SAMPLE_IMAGES.food,
        outputImage: SAMPLE_IMAGES.food,
        prompt: 'レストラン風に盛り付け',
        parameters: { intensity: 75, setting: 'レストラン', season: '春夏' }
      }
    ]
  },

  // SNS・マーケティング系
  {
    id: 'sns-optimization',
    name: 'SNS最適化',
    category: 'marketing',
    description: '画像をSNS用に最適化して魅力的に表示',
    icon: '📱',
    promptTemplate: '画像を[プラットフォーム]用に最適化してください。サイズ: [サイズ]、レイアウト: [レイアウト]',
    tags: ['画像最適化', 'SNS', 'マーケティング'],
    parameters: [
      {
        id: 'platform',
        name: 'プラットフォーム',
        type: 'select',
        defaultValue: 'Instagram',
        options: ['Instagram', 'Twitter', 'Facebook', 'TikTok', 'YouTube']
      },
      {
        id: 'size',
        name: 'サイズ',
        type: 'select',
        defaultValue: '1:1',
        options: ['1:1', '16:9', '9:16', '4:5', '2:3']
      },
      {
        id: 'style',
        name: 'スタイル',
        type: 'select',
        defaultValue: 'モダン',
        options: ['モダン', 'ミニマル', 'カラフル', 'エレガント', 'カジュアル']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: 'Instagram用最適化',
        description: 'Instagram用に画像を最適化',
        inputImage: SAMPLE_IMAGES.optimized,
        outputImage: SAMPLE_IMAGES.optimized,
        prompt: 'Instagram用に最適化',
        parameters: { platform: 'Instagram', size: '1:1', style: 'モダン' }
      }
    ]
  },

  // デザイン・クリエイティブ系
  {
    id: 'logo-generation',
    name: 'ロゴ生成',
    category: 'design',
    description: 'ブランド名から美しいロゴデザインを生成',
    icon: '🎨',
    promptTemplate: '[ブランド名]のロゴを[業種]に適したデザインで生成してください。スタイル: [スタイル]、色: [色]',
    tags: ['テキスト描画', 'ロゴ', 'ブランディング'],
    parameters: [
      {
        id: 'brand-name',
        name: 'ブランド名',
        type: 'input',
        defaultValue: 'Bananano AI'
      },
      {
        id: 'industry',
        name: '業種',
        type: 'select',
        defaultValue: 'テクノロジー',
        options: ['テクノロジー', 'ファッション', 'フード', 'エンターテイメント', 'ビジネス']
      },
      {
        id: 'style',
        name: 'スタイル',
        type: 'select',
        defaultValue: 'モダン',
        options: ['モダン', 'クラシック', 'ミニマル', 'プレイフル', 'エレガント']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: 'テック系ロゴ',
        description: 'テクノロジー企業向けロゴ',
        outputImage: SAMPLE_IMAGES.logo,
        prompt: 'Bananano AIのロゴを生成',
        parameters: { 'brand-name': 'Bananano AI', industry: 'テクノロジー', style: 'モダン' }
      }
    ]
  },

  // 汎用ツール
  {
    id: 'general-image-generation',
    name: '汎用画像生成',
    category: 'general',
    description: 'テキスト説明から様々な画像を生成',
    icon: '🖼️',
    promptTemplate: 'プロンプト: {prompt}、スタイル: {style}、品質: {quality}',
    tags: ['画像生成', '汎用', 'AI'],
    parameters: [
      {
        id: 'style',
        name: 'スタイル',
        type: 'select',
        defaultValue: '自然',
        options: ['自然', 'アート', '現実', 'ファンタジー', 'ビジネス']
      },
      {
        id: 'quality',
        name: '品質',
        type: 'select',
        defaultValue: '標準',
        options: ['標準', '高品質', '超高品質']
      },
      {
        id: 'size',
        name: 'サイズ',
        type: 'select',
        defaultValue: '1024x1024',
        options: ['512x512', '768x768', '1024x1024', '16:9', '9:16']
      }
    ],
    examples: [
      {
        id: 'ex1',
        title: '風景生成',
        description: '美しい風景画像を生成',
        outputImage: SAMPLE_IMAGES.landscape,
        prompt: '光るキノコと幻想的な照明がある魔法の森',
        parameters: { style: 'アート', quality: '高品質', size: '1024x1024' }
      }
    ]
  }
];

export const getToolById = (id: string): UniversalTool | undefined => {
  return UNIVERSAL_TOOLS.find(tool => tool.id === id);
};

export const getToolsByCategory = (category: string): UniversalTool[] => {
  return UNIVERSAL_TOOLS.filter(tool => tool.category === category);
};

export const getToolsByTag = (tag: string): UniversalTool[] => {
  return UNIVERSAL_TOOLS.filter(tool => tool.tags?.includes(tag));
};

export const getAllTags = (): string[] => {
  const allTags = UNIVERSAL_TOOLS.flatMap(tool => tool.tags || []);
  return Array.from(new Set(allTags));
};
