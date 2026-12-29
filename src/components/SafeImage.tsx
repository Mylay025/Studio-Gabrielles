import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackLabel,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#F9EEF2] via-[#FDF9FA] to-[#F5DDE7] text-[#9E295C] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="w-6 h-6 opacity-75" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel ? (
          <span className="px-3 text-center text-[11px] font-medium text-[#63545A]">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F9EEF2] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
