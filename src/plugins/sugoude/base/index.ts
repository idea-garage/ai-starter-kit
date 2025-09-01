import React from 'react';

/**
 * ⚠️ ベースプラグイン（必須・削除禁止）
 * 
 * このプラグインは、スゴウデプラグインシステムの基盤です。
 * 削除すると、他のプラグインが全て動作しなくなります。
 * 
 * 提供機能：
 * - 基本UIコンポーネント（Button、Card、Input）
 * - 共通コンポーネント（LoadingSpinner、ErrorMessage、EmptyState）
 * - Supabaseクライアントとユーティリティ
 * - 共通設定とテーマ
 * - 基本型定義
 */

// ベースプラグインのエクスポート
export const BasePlugin = {
  name: 'sugoude-base',
  version: '1.0.0',
  description: 'スゴウデ基本プラグイン（必須・削除禁止）',
  dependencies: [],
  critical: true, // 削除禁止フラグ
  
  // 基本UIコンポーネント
  ui: {
    Button: () => import('./components/ui/Button'),
    Card: () => import('./components/ui/Card'),
    Input: () => import('./components/ui/Input'),
  },
  
  // 共通コンポーネント
  components: {
    LoadingSpinner: () => import('./components/LoadingSpinner'),
    ErrorMessage: () => import('./components/ErrorMessage'),
    EmptyState: () => import('./components/EmptyState'),
  },
  
  // Supabaseクライアントとユーティリティ
  services: {
    supabase: () => import('./services/sugoude-base.service'),
  },
  
  // 基本設定
  config: {
    theme: {
      colors: {
        primary: '#3b82f6',
        secondary: '#6b7280',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
      },
    },
  },
};

export default BasePlugin;
