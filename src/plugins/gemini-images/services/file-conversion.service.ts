/**
 * ファイル変換サービス
 * Base64データからFileオブジェクトへの変換を管理
 */
export class FileConversionService {
  /**
   * Base64データからFileオブジェクトを作成
   * @param base64Data Base64エンコードされたデータ（data:image/...;base64,を含む）
   * @param filename ファイル名
   * @param mimeType MIMEタイプ（デフォルト: image/png）
   * @returns Fileオブジェクト
   */
  static base64ToFile(base64Data: string, filename: string, mimeType: string = 'image/png'): File {
    // data:image/...;base64,の部分を除去
    const base64String = base64Data.includes(',') ? base64Data.split(',')[1] : base64Data;
    
    // Base64をデコード
    const byteCharacters = atob(base64String);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    // Uint8Arrayに変換
    const byteArray = new Uint8Array(byteNumbers);
    
    // Fileオブジェクトを作成
    return new File([byteArray], filename, { type: mimeType });
  }

  /**
   * Base64データからFileオブジェクトを作成（画像用の簡易版）
   * @param imageUrl Base64エンコードされた画像データ
   * @param filename ファイル名
   * @returns Fileオブジェクト
   */
  static imageUrlToFile(imageUrl: string, filename: string): File {
    return this.base64ToFile(imageUrl, filename, 'image/png');
  }

  /**
   * 複数のBase64データからFileオブジェクトの配列を作成
   * @param base64DataArray Base64データの配列
   * @param filenamePrefix ファイル名のプレフィックス
   * @param mimeType MIMEタイプ
   * @returns Fileオブジェクトの配列
   */
  static base64ArrayToFiles(base64DataArray: string[], filenamePrefix: string, mimeType: string = 'image/png'): File[] {
    return base64DataArray.map((base64Data, index) => {
      const filename = `${filenamePrefix}-${index + 1}.png`;
      return this.base64ToFile(base64Data, filename, mimeType);
    });
  }
}
