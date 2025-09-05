import React, { useRef, useState } from 'react';

interface ImageSelectorProps {
  onImageSelect: (imageUrl: string) => void;
  currentImage?: string | null;
  className?: string;
  placeholder?: string;
  accept?: string;
  maxSize?: number; // MB
  variant?: 'default' | 'compact' | 'inline';
  containerClassName?: string;
  buttonClassName?: string;
}

export const ImageSelector: React.FC<ImageSelectorProps> = ({
  onImageSelect,
  currentImage,
  className,
  placeholder = "画像を選択",
  accept = "image/*",
  maxSize = 10,
  variant = 'default',
  containerClassName,
  buttonClassName
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = (file: File) => {
    setError(null);
    
    // ファイルサイズチェック
    if (file.size > maxSize * 1024 * 1024) {
      setError(`ファイルサイズは${maxSize}MB以下にしてください`);
      return;
    }

    // ファイルタイプチェック
    if (!file.type.startsWith('image/')) {
      setError('画像ファイルを選択してください');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageSelect(result);
    };
    reader.readAsDataURL(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  // インラインバリアント用のレンダリング（3行分）
  if (variant === 'inline') {
    return (
      <div className={`w-full ${className || ''}`}>
        <div
          onClick={handleClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`
            w-full flex flex-col gap-3 p-4 text-sm
            bg-background border border-input rounded-md
            hover:bg-accent/5 hover:border-accent/30 
            focus-within:ring-2 focus-within:ring-ring focus-within:border-ring
            transition-all duration-200 cursor-pointer
            ${isDragOver ? 'border-accent/50 bg-accent/10' : ''}
            ${containerClassName || ''}
          `.trim()}
        >
          {/* 上部：テキスト表示 */}
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              {currentImage ? (
                <span className="text-sm text-muted-foreground">画像が選択されています</span>
              ) : (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">{placeholder}</span>
                  {isDragOver && (
                    <span className="text-xs text-accent animate-pulse">ここにドロップ</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* 中部：画像プレビュー */}
          {currentImage && (
            <div className="flex justify-center relative">
              <img
                src={currentImage}
                alt="選択された画像"
                className="max-w-full h-32 object-contain rounded-lg border border-border shadow-sm"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onImageSelect('');
                }}
                className="absolute -top-2 -right-2 w-6 h-6 bg-white/80 hover:bg-white text-gray-600 hover:text-gray-800 rounded-full border border-gray-300 hover:border-gray-400 flex items-center justify-center text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-md"
                title="画像を解除"
              >
                ×
              </button>
            </div>
          )}

          {/* 下部：ドラッグ&ドロップ指示 */}
          {!currentImage && (
            <div className="text-center py-2">
              <div className="text-gray-400 mb-2">
                <svg className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <p className="text-xs text-muted-foreground">ドラッグ&ドロップも可能</p>
              <p className="text-xs text-muted-foreground">最大{maxSize}MB</p>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        {error && (
          <p className="text-sm text-destructive mt-1">{error}</p>
        )}
      </div>
    );
  }

  // デフォルトバリアント用のレンダリング
  return (
    <div className={`space-y-2 ${className || ''}`}>
      <div
        className={`
          relative border border-gray-200/80 bg-white/80 backdrop-blur-sm rounded-lg transition-all duration-200 cursor-pointer
          hover:border-blue-400 hover:bg-blue-50
          ${isDragOver ? 'border-blue-500 bg-blue-100' : ''}
          ${currentImage ? 'border-gray-300' : 'border-gray-300'}
          ${error ? 'border-red-300 bg-red-50' : ''}
          ${containerClassName || ''}
        `.trim()}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {currentImage ? (
          <div className="p-4">
            <img
              src={currentImage}
              alt="選択された画像"
              className="max-w-full h-auto max-h-64 mx-auto rounded-lg shadow-sm"
            />
            <div className="mt-3 text-center">
              <p className="text-sm text-gray-600">クリックして別の画像を選択</p>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <p className="text-sm text-gray-600 mb-2">{placeholder}</p>
            <p className="text-sm text-gray-500">ドラッグ&ドロップも可能</p>
            <p className="text-xs text-gray-400 mt-1">最大{maxSize}MB</p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 text-center">{error}</p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
