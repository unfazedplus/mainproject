import { useState, useRef } from 'react';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { supabase } from '../../utils/supabase';

interface ImageUploadProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
}

export function ImageUpload({ images, onImagesChange, maxImages = 5 }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    handleFiles(files);
  };

  const compressImage = (file: File): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        const maxWidth = 1000;
        const maxHeight = 1000;
        let { width, height } = img;

        if (width > height) {
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
          }
        }

        canvas.width = width;
        canvas.height = height;

        ctx?.drawImage(img, 0, 0, width, height);
        canvas.toBlob(
          (blob) => {
            if (blob) resolve(blob);
            else reject(new Error('Failed to compress image'));
          },
          'image/jpeg',
          0.85
        );
      };

      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = URL.createObjectURL(file);
    });
  };

  const handleFiles = async (files: File[]) => {
    setUploadError('');
    const imageFiles = files.filter(file => file.type.startsWith('image/'));
    const remainingSlots = maxImages - images.length;
    const filesToProcess = imageFiles.slice(0, remainingSlots);

    if (filesToProcess.length === 0) return;

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setUploadError('You must be logged in to upload images.');
      return;
    }

    setIsUploading(true);
    const uploadedUrls: string[] = [];

    for (const file of filesToProcess) {
      try {
        const compressedBlob = await compressImage(file);
        const filePath = user.id + '/' + Date.now() + '-' + Math.random().toString(36).slice(2) + '.jpg';

        const { error: uploadErr } = await supabase.storage
          .from('newsletter-images')
          .upload(filePath, compressedBlob, {
            contentType: 'image/jpeg',
            upsert: false,
          });

        if (uploadErr) {
          console.error('Failed to upload image:', uploadErr);
          setUploadError('Some images failed to upload.');
          continue;
        }

        const { data: publicUrlData } = supabase.storage
          .from('newsletter-images')
          .getPublicUrl(filePath);

        uploadedUrls.push(publicUrlData.publicUrl);
      } catch (error) {
        console.error('Failed to process image:', error);
        setUploadError('Some images failed to upload.');
      }
    }

    if (uploadedUrls.length > 0) {
      onImagesChange([...images, ...uploadedUrls]);
    }
    setIsUploading(false);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

   return (
    <div className="space-y-4">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
          isUploading
            ? 'border-orange-300 bg-orange-50 dark:bg-orange-900/10 cursor-wait'
            : isDragging
            ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 cursor-pointer'
            : images.length >= maxImages
            ? 'border-line bg-surface-secondary cursor-not-allowed'
            : 'border-line hover:border-orange-400 hover:bg-surface-secondary cursor-pointer'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={images.length < maxImages && !isUploading ? openFileDialog : undefined}
      >
        <div className="flex flex-col items-center gap-3">
          <div className={`p-3 rounded-full ${
            images.length >= maxImages
              ? 'bg-surface-tertiary'
              : 'bg-orange-100 dark:bg-orange-900/30'
          }`}>
            {isUploading ? (
              <Loader2 className="w-6 h-6 text-orange-500 animate-spin" />
            ) : (
              <Upload className={`w-6 h-6 ${
                images.length >= maxImages ? 'text-ink-muted' : 'text-orange-500'
              }`} />
            )}
          </div>
          <div>
            <p className={`font-medium ${
              images.length >= maxImages ? 'text-ink-muted' : 'text-ink'
            }`}>
              {isUploading
                ? 'Uploading...'
                : images.length >= maxImages
                ? 'Maximum images reached'
                : 'Drag & drop images here or click to select'
              }
            </p>
            <p className="text-sm text-ink-secondary mt-1">
              {images.length >= maxImages
                ? `${images.length}/${maxImages} images uploaded`
                : `PNG, JPG, GIF up to 10MB (${images.length}/${maxImages})`
              }
            </p>
          </div>
        </div>
      </div>

      {uploadError && (
        <p className="text-red-500 text-sm">{uploadError}</p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      {images.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-ink-secondary" />
            <span className="text-sm font-medium text-ink-secondary">
              Uploaded Images ({images.length})
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square bg-surface-secondary rounded-lg overflow-hidden border border-line">
                  <img
                    src={image}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 hover:bg-red-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(index);
                  }}
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
  
