// ベースプラグイン型定義

// プラグイン基本型
export interface Plugin {
  name: string;
  version: string;
  description: string;
  author: string;
  license: string;
  type: 'required' | 'optional';
  critical: boolean;
  readOnly?: boolean;
  platformManaged?: boolean;
  dependencies: string[];
  files: string[];
  components: {
    main: string[];
    pages: string[];
    features: string[];
    common: string[];
    ui: string[];
  };
  services: Record<string, string>;
  types: Record<string, string>;
  config: Record<string, string>;
  styles: Record<string, string>;
}

// プラグイン設定型（後方互換性のため保持）
export interface PluginConfig {
  theme: ThemeConfig;
  common: CommonConfig;
}

// テーマ設定型
export interface ThemeConfig {
  colors: {
    primary: string;
    secondary: string;
    success: string;
    warning: string;
    error: string;
  };
}

// 共通設定型
export interface CommonConfig {
  button: {
    primary: string;
    secondary: string;
    outline: string;
  };
  card: string;
  input: string;
}

// プラグインエクスポート型
export interface PluginExport {
  default: Plugin;
  [key: string]: any;
}

// 後方互換性のためBasePluginも保持（configは文字列レコードとして扱う）
export interface BasePlugin extends Omit<Plugin, 'config'> {
  config: PluginConfig;
}
