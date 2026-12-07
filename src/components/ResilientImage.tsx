import { useState } from 'react';
import { Palmtree } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[160px] bg-gradient-to-br from-deep-ocean-blue via-ocean-700 to-tropical-green flex flex-col items-center justify-center p-6 text-center text-sand-50"
      >
        <Palmtree className="w-10 h-10 text-sunset-gold mb-2 opacity-90" aria-hidden="true" />
        <span className="font-headline text-base text-white">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
