import React, { useCallback, useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon } from 'lucide-react';
import { UploadedImage } from '../types';

interface ImageUploaderProps {
  onImageSelected: (image: UploadedImage | null) => void;
  currentImage: UploadedImage | null;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelected, currentImage }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      // Extract base64 data (remove data:image/xxx;base64, prefix)
      const base64 = result.split(',')[1];
      
      onImageSelected({
        file,
        previewUrl: result,
        base64,
        mimeType: file.type
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelected(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <div
        onClick={() => !currentImage && fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`
          relative group cursor-pointer overflow-hidden rounded-2xl border-2 border-dashed transition-all duration-300
          ${currentImage 
            ? 'border-transparent h-[400px]' 
            : 'h-64 border-slate-700 hover:border-teal-500 hover:bg-slate-900/50'
          }
          ${isDragging ? 'border-teal-500 bg-teal-500/10' : 'bg-slate-900/30'}
        `}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileInput}
          className="hidden"
          accept="image/*"
        />

        {currentImage ? (
          <>
            <img
              src={currentImage.previewUrl}
              alt="Preview"
              className="w-full h-full object-contain bg-black/40 backdrop-blur-sm"
            />
            <button
              onClick={clearImage}
              className="absolute top-4 right-4 p-2 bg-black/60 hover:bg-red-500/80 text-white rounded-full transition-colors backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-lg text-sm text-slate-200">
              <p className="truncate font-medium">{currentImage.file.name}</p>
            </div>
          </>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <div className={`
              p-4 rounded-full mb-4 transition-colors duration-300
              ${isDragging ? 'bg-teal-500/20 text-teal-400' : 'bg-slate-800 text-slate-500 group-hover:bg-teal-500/10 group-hover:text-teal-400'}
            `}>
              {isDragging ? <ImageIcon className="w-8 h-8" /> : <Upload className="w-8 h-8" />}
            </div>
            <p className="text-lg font-medium text-slate-300 mb-1">
              {isDragging ? 'Drop image here' : 'Upload a photo to analyze'}
            </p>
            <p className="text-sm text-slate-500">
              Supports JPEG, PNG, WEBP
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageUploader;
