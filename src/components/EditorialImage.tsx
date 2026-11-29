import React, { useState } from 'react';
import { Compass, Mountain, Waves, Building2, BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src?: string;
  alt: string;
  tone?: 'ocean' | 'mountain' | 'heritage' | 'alpine' | 'coastal' | 'highland' | 'urban' | 'garden';
  caption?: string;
  className?: string;
  aspectClass?: string;
}

const TONE_STYLES: Record<string, { bg: string; label: string; Icon: React.ComponentType<{ className?: string }> }> = {
  ocean: {
    bg: 'from-[#E5ECE9] via-[#D4E0DC] to-[#C2D2CD]',
    label: 'Hải trình & Vịnh biển',
    Icon: Waves,
  },
  coastal: {
    bg: 'from-[#E5ECE9] via-[#D4E0DC] to-[#C2D2CD]',
    label: 'Nghỉ dưỡng ven biển',
    Icon: Waves,
  },
  mountain: {
    bg: 'from-[#EAEBE4] via-[#DCE0D5] to-[#CAD0C1]',
    label: 'Cao nguyên & Thung lũng',
    Icon: Mountain,
  },
  highland: {
    bg: 'from-[#EAEBE4] via-[#DCE0D5] to-[#CAD0C1]',
    label: 'Biệt thự triền núi',
    Icon: Mountain,
  },
  heritage: {
    bg: 'from-[#EFEAE2] via-[#E3DBD0] to-[#D5CABD]',
    label: 'Di sản & Văn hóa',
    Icon: Compass,
  },
  alpine: {
    bg: 'from-[#E6EAF0] via-[#D7DEE8] to-[#C6D0DF]',
    label: 'Hành trình Dãy Alps',
    Icon: Mountain,
  },
  urban: {
    bg: 'from-[#EFECE6] via-[#E4DFD6] to-[#D6CFC3]',
    label: 'Kiến trúc Phố cổ',
    Icon: Building2,
  },
  garden: {
    bg: 'from-[#ECECE4] via-[#DFDFD4] to-[#CFD1C2]',
    label: 'Vườn tĩnh tại',
    Icon: BookOpen,
  },
};

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  tone = 'heritage',
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
}) => {
  const [hasError, setHasError] = useState(false);
  const style = TONE_STYLES[tone] ?? TONE_STYLES.heritage;
  const Icon = style.Icon;

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div className={`relative w-full overflow-hidden bg-[#EBE6DF] ${aspectClass}`}>
        {src && !hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${style.bg} p-6 text-center text-[#1C1917]`}
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center border border-[#1C1917]/15 bg-[#FBF9F5]/75">
              <Icon className="h-5 w-5 text-[#1E3A8A]" />
            </div>
            <p className="font-editorial text-lg font-medium tracking-tight text-[#1C1917]">
              {alt}
            </p>
            <p className="mt-1 text-xs text-[#57534E]">{style.label}</p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2 font-editorial text-xs italic text-[#57534E]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};
