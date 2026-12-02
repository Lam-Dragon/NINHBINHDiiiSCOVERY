import React, { useState } from 'react';
import { Mountain, Utensils } from 'lucide-react';

interface ArtworkProps {
  artworkKey: string;
  title: string;
}

export function DestinationArtwork({ title }: ArtworkProps) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#E4EFE8] via-[#F5F2E8] to-[#D4E6DC] flex flex-col items-center justify-center p-6 text-center">
      <Mountain className="w-8 h-8 text-[#0D7359] mb-2" aria-hidden="true" />
      <span className="font-display text-base font-semibold text-[#1A261E]">{title}</span>
    </div>
  );
}

export function DishArtwork({ title }: ArtworkProps) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F7EEDB] via-[#FAF8F2] to-[#E5EFE8] flex flex-col items-center justify-center p-6 text-center">
      <Utensils className="w-8 h-8 text-[#0D7359] mb-2" aria-hidden="true" />
      <span className="font-display text-base font-semibold text-[#1A261E]">{title}</span>
    </div>
  );
}

interface MediaFrameProps {
  src?: string;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
}

export function MediaFrame({ src, alt, fallback, className = '' }: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return <div className={`w-full h-full ${className}`}>{fallback}</div>;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
