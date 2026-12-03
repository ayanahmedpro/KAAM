import { useTheme } from '../context/ThemeContext';
import { OccasionMotifIcon } from './OccasionMotifIcon';

interface BrandLogoProps {
  brandEn?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ brandEn = 'Kaam', size = 'md' }: BrandLogoProps) {
  const { occasionTheme, themeDef } = useTheme();
  const iconSize = size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const urduSize = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl';
  const enSize = size === 'sm' ? 'text-lg' : size === 'lg' ? 'text-2xl' : 'text-xl';
  const isFestival = occasionTheme !== 'simple';

  return (
    <span className="inline-flex items-center gap-2 shrink-0 select-none">
      {isFestival ? (
        <span
          className={`${iconSize} rounded-lg shrink-0 inline-flex items-center justify-center border shadow-xs text-white transition-colors`}
          style={{
            backgroundColor: themeDef.primaryHex,
            borderColor: themeDef.secondaryHex,
          }}
          aria-hidden="true"
        >
          <OccasionMotifIcon motif={themeDef.motif} className="w-4 h-4" />
        </span>
      ) : (
        <img
          src="/icon.svg"
          alt=""
          aria-hidden="true"
          className={`${iconSize} rounded-lg shrink-0 object-contain`}
        />
      )}
      <span className="inline-flex items-baseline gap-1.5 tracking-tight">
        <span className={`font-urdu text-teal-700 font-bold leading-none ${urduSize}`}>کام</span>
        <span className={`font-bold text-slate-900 leading-none ${enSize}`}>{brandEn}</span>
      </span>
    </span>
  );
}
