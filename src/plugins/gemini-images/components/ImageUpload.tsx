import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
  currentImage: string | null;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageUpload,
  currentImage
}) => {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          onImageUpload(result);
        }
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp']
    },
    multiple: false
  });

  const handleRemoveImage = () => {
    onImageUpload('');
  };

  if (currentImage) {
    return (
      <div className="space-y-3">
        <div className="relative">
          <img
            src={currentImage}
            alt="アップロード済み画像"
            className="w-full h-32 sm:h-48 object-cover rounded-lg border-2 border-gray-200 dark:border-gray-600"
          />
          <button
            onClick={handleRemoveImage}
            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center hover:bg-red-600 transition-colors text-sm sm:text-base"
          >
            ×
          </button>
        </div>
        <div className="text-center">
          <button
            {...getRootProps()}
            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 text-sm font-medium w-full sm:w-auto"
          >
            🔄 別の画像を選択
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-lg p-4 sm:p-8 text-center cursor-pointer transition-colors ${
        isDragActive
          ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20'
          : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800/50'
      }`}
    >
      <input {...getInputProps()} />
      <div className="space-y-2 sm:space-y-3">
        <div className="text-3xl sm:text-4xl">📸</div>
        <div className="text-base sm:text-lg font-medium text-gray-900 dark:text-white">
          {isDragActive ? 'ここに画像をドロップ' : '画像をアップロード'}
        </div>
        <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
          クリックしてファイルを選択、またはドラッグ&ドロップ
        </div>
        <div className="text-xs text-gray-400 dark:text-gray-500">
          対応形式: JPEG, PNG, GIF, WebP
        </div>
      </div>
    </div>
  );
};

