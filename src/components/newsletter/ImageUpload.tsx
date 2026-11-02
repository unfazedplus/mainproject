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
      <button
        type="button"
        className={`w-full rounded-xl border-2 border-dashed p-4 text-center transition-colors sm:p-8 ${
          isUploading
            ? 'cursor-wait border-orange-300 bg-orange-50 dark:bg-orange-900/10'
            : isDragging
            ? 'cursor-pointer border-orange-500 bg-orange-50 dark:bg-orange-900/20'
            : images.length >= maxImages
            ? 'cursor-not-allowed border-line bg-surface-secondary'
            : 'cursor-pointer border-line hover:border-orange-400 hover:bg-surface-secondary'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={images.length < maxImages && !isUploading ? openFileDialog : undefined}
        disabled={images.length >= maxImages || isUploading}
      >
        <div className="flex flex-col items-center gap-3">
          <div className={`rounded-full p-3 ${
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
            <p className="mt-1 text-sm text-ink-secondary">
              {images.length >= maxImages
                ? `${images.length}/${maxImages} images uploaded`
                : `PNG, JPG, GIF up to 10MB (${images.length}/${maxImages})`
              }
            </p>
          </div>
        </div>
      </button>

      {uploadError && (
        <p className="text-sm text-red-600" role="alert">{uploadError}</p>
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
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
            {images.map((image, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square overflow-hidden rounded-xl border border-line bg-surface-secondary">
                  <img
                    src={image}
                    alt={`Upload ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  type="button"
                  className="absolute right-1 top-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-red-600 text-white shadow-lg transition-colors hover:bg-red-700 sm:-right-2 sm:-top-2 sm:h-8 sm:w-8 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeImage(index);
                  }}
                  aria-label={`Remove image ${index + 1}`}
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
  
