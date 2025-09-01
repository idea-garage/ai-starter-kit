/**
 * ベースプラグイン - 共通ユーティリティサービス
 * 全プラグインで使用する共通ユーティリティを提供
 */

// DB入出力時のタイムゾーン対応ユーティリティ（最小限）
export const dateUtils = {
  /**
   * 現在の日時をISO文字列で取得（UTC）
   * DB保存用
   */
  now(): string {
    return new Date().toISOString();
  },

  /**
   * 日付文字列をDateオブジェクトに変換（タイムゾーン対応）
   * DBから取得したデータの解析用
   */
  parseDate(dateString: string | Date): Date {
    if (dateString instanceof Date) return dateString;
    return new Date(dateString);
  },
};

export default { dateUtils };
