import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { uploadAvatar } from '../services/profiles';

interface AvatarUploadProps {
  userId: string;
  currentUrl: string | null;
  fallbackEmoji?: string;
  size?: number;
  onUploaded?: (url: string) => void;
}

/**
 * Cinematic avatar upload component.
 * Click to choose a new image; uploads to Supabase Storage and updates the profile.
 */
export function AvatarUpload({
  userId,
  currentUrl,
  fallbackEmoji = '🪞',
  size = 96,
  onUploaded,
}: AvatarUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentUrl);
  const [error, setError] = useState<string | null>(null);

  const handlePick = () => inputRef.current?.click();

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image must be under 5 MB.');
      return;
    }

    setError(null);
    setUploading(true);

    // Optimistic local preview
    const localUrl = URL.createObjectURL(file);
    setPreviewUrl(localUrl);

    const url = await uploadAvatar(userId, file);
    setUploading(false);

    if (url) {
      setPreviewUrl(url);
      onUploaded?.(url);
    } else {
      setError('Upload failed. Try again.');
      setPreviewUrl(currentUrl);
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.button
        type="button"
        onClick={handlePick}
        disabled={uploading}
        whileHover={{ scale: uploading ? 1 : 1.04 }}
        whileTap={{ scale: 0.98 }}
        className="relative rounded-full overflow-hidden group"
        style={{
          width: size,
          height: size,
          border: '2px solid #c9a53b',
          boxShadow: '0 0 24px rgba(201,165,59,0.35)',
        }}
        aria-label="Upload profile picture"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="Your avatar" className="w-full h-full object-cover" />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center text-4xl"
            style={{ background: 'rgba(201,165,59,0.1)' }}
          >
            {fallbackEmoji}
          </div>
        )}

        <div
          className="absolute inset-0 flex items-center justify-center text-[10px] font-bold tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ background: 'rgba(0,0,0,0.55)', color: '#c9a53b' }}
        >
          {uploading ? 'Uploading…' : 'Change'}
        </div>
      </motion.button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />

      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
}
