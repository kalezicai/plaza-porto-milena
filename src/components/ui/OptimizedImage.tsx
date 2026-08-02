import { useState, ImgHTMLAttributes } from 'react';

interface OptimizedImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function OptimizedImage({ src, alt, width, height, className = '', ...props }: OptimizedImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  const fallbackSrc = '/gallery/portomilena.restaurant_1722436397_3424367158169501963_3740342874.jpg';

  return (
    <div className={`relative overflow-hidden ${className}`} style={width && height ? { aspectRatio: `${width}/${height}` } : undefined}>
      {!loaded && !error && (
        <div className="absolute inset-0 bg-stone-100 animate-pulse" />
      )}
      <img
        src={error ? fallbackSrc : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        {...props}
      />
    </div>
  );
}
