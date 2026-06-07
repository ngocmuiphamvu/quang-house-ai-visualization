import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: 'auto' | 'video' | 'square' | 'portrait' | 'wide' | 'tall';
}

export const SkeletonImage: React.FC<SkeletonImageProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'auto',
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const aspectClasses = {
    auto: '',
    video: 'aspect-video',
    square: 'aspect-square',
    portrait: 'aspect-[3/4]',
    wide: 'aspect-[16/10]',
    tall: 'aspect-[9/16]'
  };

  return (
    <div className={`relative overflow-hidden bg-brand-beige select-none ${aspectClasses[aspectRatio]} ${className}`}>
      {hasError ? (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand-beige via-[#efe9e0] to-brand-gray px-6 text-center">
          <p className="text-[11px] uppercase tracking-widest text-brand-charcoal/80 font-semibold">
            Asset not found
          </p>
          <p className="text-[11px] text-brand-charcoal/70 leading-relaxed max-w-md">
            Please copy project media into public/assets/Phối cảnh nhà anh Quang/
          </p>
        </div>
      ) : null}

      {/* Skeleton Shimmer Overlay */}
      <AnimatePresence>
        {!isLoaded && !hasError && (
          <motion.div
            key="skeleton"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-10 flex items-center justify-center bg-brand-beige"
          >
            <div className="w-full h-full animate-pulse bg-gradient-to-r from-brand-beige via-[#efe9e0] to-brand-beige bg-[length:200%_100%] relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-[10px] uppercase tracking-widest text-[#B99A6B]/50 font-sans font-medium">
                  Studio Render Loading
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setIsLoaded(false);
          setHasError(true);
        }}
        className={`w-full h-full object-cover transition-all duration-700 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
        }`}
      />
    </div>
  );
};

export default SkeletonImage;
