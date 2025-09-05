import { Plugin } from '../base/types/base-types';
  
/**
 * Gemini Images プラグイン
 * AI-powered image generation and editing with flexible provider support
 */
export const GeminiImagesPlugin: Plugin = {
  name: 'gemini-images',
  version: '1.0.0',
  description: 'AI-powered image generation and editing with flexible provider support',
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
    main: ['GeminiImageMain', 'GeminiImageHeader'],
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
    styles: './types/styles.ts',
    theme: './types/theme.ts'
  },
  config: {
    universalTools: './config/universal-tools.ts',
    presets: './config/preset.ts',
    theme: './config/theme.ts'
  },
  styles: {
    tokens: './styles/styles.ts',
    utils: './styles/utils.ts',
    theme: './styles/theme.ts'
  }
};

export default GeminiImagesPlugin;
