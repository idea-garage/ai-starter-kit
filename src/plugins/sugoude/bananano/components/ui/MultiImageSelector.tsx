import React, { useRef, useState } from 'react';
import { cn } from '../utils';

interface MultiImageSelectorProps {
  onImagesSelect: (imageUrls: string[]) => void;
  currentImages?: string[];
  className?: string;
  placeholder?: string;
  accept?: string;
  maxSize?: number; // MB
  maxCount?: number; // 最大枚数
}

export const MultiImageSelector: React.FC<MultiImageSelectorProps> = ({
  onImagesSelect,
  currentImages = [],
  className,
  placeholder = "画像をクリックして選択（複数枚対応）",
  accept = "image/*",
  maxSize = 10,
  maxCount = 10
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilesSelect = (files: FileList) => {
    setError(null);
    
    if (files.length === 0) return;
    
    // 最大枚数チェック
    if (currentImages.length + files.length > maxCount) {
      setError(`最大${maxCount}枚まで選択可能です（現在${currentImages.length}枚）`);
      return;
    }

    const validFiles: File[] = [];
    const errors: string[] = [];

    Array.from(files).forEach((file, index) => {
      // ファイルサイズチェック
      if (file.size > maxSize * 1024 * 1024) {
        errors.push(`${file.name}: ファイルサイズは${maxSize}MB以下にしてください`);
        return;
      }

      // ファイルタイプチェック
      if (!file.type.startsWith('image/')) {
        errors.push(`${file.name}: 画像ファイルを選択してください`);
        return;
      }

      validFiles.push(file);
    });

    if (errors.length > 0) {
      setError(errors.join('\n'));
      return;
    }

    if (validFiles.length === 0) return;

    // 複数ファイルを読み込み
    const imagePromises = validFiles.map(file => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const result = e.target?.result as string;
          resolve(result);
        };
        reader.readAsDataURL(file);
      });
    });

    Promise.all(imagePromises).then(imageUrls => {
      onImagesSelect([...currentImages, ...imageUrls]);
    });
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      handleFilesSelect(files);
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
      handleFilesSelect(files);
    }
  };

  const handleRemoveImage = (index: number) => {
    const newImages = currentImages.filter((_, i) => i !== index);
    onImagesSelect(newImages);
  };

  return (
    <div className={cn("space-y-2", className)}>
      <div
        className={cn(
          "relative border-2 border-dashed rounded-lg transition-all duration-200 cursor-pointer",
          "hover:border-blue-400 hover:bg-blue-50",
          isDragOver && "border-blue-500 bg-blue-100",
          currentImages.length > 0 ? "border-gray-300" : "border-gray-300",
          error && "border-red-300 bg-red-50"
        )}
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {currentImages.length > 0 ? (
          <div className="p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
              {currentImages.map((image, index) => (
                <div key={index} className="relative group">
                  <img
                    src={image}
                    alt={`画像${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg shadow-sm"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveImage(index);
                    }}
                    className="absolute -top-2 -right-2 h-6 w-6 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                  >
                    ×
                  </button>
                  <div className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-1 rounded">
                    {index + 1}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600">クリックして画像を追加</p>
              <p className="text-xs text-gray-500 mt-1">現在 {currentImages.length}/{maxCount} 枚</p>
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
            <p className="text-sm text-gray-500">ドラッグ&ドロップも可能（複数枚対応）</p>
            <p className="text-xs text-gray-400 mt-1">最大{maxCount}枚、各{maxSize}MB以下</p>
          </div>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-600 text-center whitespace-pre-line">{error}</p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple
        onChange={handleFileChange}
        className="hidden"
      />
    </div>
  );
};
