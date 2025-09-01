import { Plugin } from '../base/types/sugoude-base-types';

/**
 * Bananano AI プラグイン
 * AI画像生成・編集のための汎用ツールセット
 */
export const BanananoPlugin: Plugin = {
  name: 'sugoude-bananano',
  version: '1.0.0',
  description: 'AI画像生成・編集のための汎用ツールセット',
  author: 'Sugoude Team',
  license: 'MIT',
  type: 'optional',
  critical: false,
  dependencies: ['base'],
  files: [
    'components/**/*',
    'services/**/*',
    'config/**/*',
    'types/**/*',
    'styles/**/*',
    'assets/**/*'
  ],
  components: {
    main: ['BanananoMain', 'BanananoHeader'],
    pages: ['ToolSelectionPage', 'InputOutputPage', 'HistoryPage'],
    features: [
      'TextToImageGenerator',
      'TextRenderer',
      'ImageEditor',
      'StyleTransfer',
      'IterativeEditor',
      'ImageFusion',
      'HistoryManager'
    ],
    common: [
      'ToolSelector',
      'ParameterInput',
      'ImageUpload',
      'PresetSelector'
    ],
    ui: [
      'Button',
      'Card',
      'Input',
      'Select',
      'Badge',
      'ImageSelector',
      'MultiImageSelector'
    ]
  },
  services: {
    imageGeneration: './services/image-generation.service.ts',
    auth: './services/auth.service.ts',
    storage: './services/storage.service.ts'
  },
  types: {
    universalTool: './types/universal-tool.ts',
    styles: './types/styles.ts'
  },
  config: {
    universalTools: './config/universal-tools.ts',
    presets: './config/preset.ts'
  },
  styles: {
    tokens: './styles/styles.ts',
    utils: './styles/utils.ts'
  }
};

export default BanananoPlugin;
