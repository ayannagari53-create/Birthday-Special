import { useState } from 'react';
import { Camera } from 'lucide-react';

interface ResilientPhotoProps {
  src?: string;
  alt: string;
  label?: string;
  date?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function ResilientPhoto({
  src,
  alt,
  label,
  date,
  className = '',
  imgClassName = '',
  priority = false,
}: ResilientPhotoProps) {
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#322042] via-[#271834] to-[#1D1228] p-6 text-center select-none ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-[#E8C77B]/20"
        />
        <div className="relative z-10 flex flex-col items-center gap-3 max-w-[220px]">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E8C77B]/35 bg-[#E8C77B]/10 text-[#E8C77B]">
            <Camera className="h-5 w-5" aria-hidden="true" />
          </div>
          {date && (
            <span className="text-[11px] tracking-widest uppercase text-[#E8C77B]/85">
              {date}
            </span>
          )}
          <p className="font-serif text-base text-[#FFF9FC]/90 leading-snug">
            {label || 'Personal Photograph'}
          </p>
          {src && (
            <p className="text-[11px] text-[#C9B8F0]/65 leading-relaxed break-all">
              Add photo at <span className="text-[#F7C9D4]/85">{src}</span>
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block h-full w-full object-cover ${imgClassName}`}
    />
  );
}
