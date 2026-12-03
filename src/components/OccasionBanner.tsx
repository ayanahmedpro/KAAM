import { X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { OccasionMotifIcon } from './OccasionMotifIcon';

export function OccasionBanner() {
  const { language } = useLanguage();
  const { occasionTheme, themeDef, customNote } = useTheme();
  const [dismissedTheme, setDismissedTheme] = useState<string | null>(null);

  if (occasionTheme === 'simple' || dismissedTheme === occasionTheme) {
    return null;
  }

  const headline =
    language === 'ur' ? themeDef.bannerHeadlineUr : themeDef.bannerHeadlineEn;
  const occasionLabel =
    language === 'ur' ? themeDef.nameUr : themeDef.nameEn;

  const motifMotionClass =
    occasionTheme === 'basant'
      ? 'animate-kaam-kite-bob'
      : occasionTheme === 'iqbal_day'
        ? 'animate-kaam-twinkle'
        : occasionTheme === 'eid'
          ? 'animate-kaam-lantern-sway origin-top'
          : occasionTheme === 'christmas'
            ? 'animate-kaam-slow-orbit'
            : 'animate-kaam-flag-wave';

  return (
    <div
      data-testid="occasion-festival-banner"
      data-occasion={occasionTheme}
      dir={language === 'ur' ? 'rtl' : 'ltr'}
      className="kaam-festival-banner relative z-30 overflow-hidden border-b px-4 py-2 text-xs sm:text-sm"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 relative z-10">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md font-bold shrink-0"
            style={{ backgroundColor: 'var(--kaam-banner-badge-bg)' }}
          >
            <span className={`inline-flex ${motifMotionClass}`}>
              <OccasionMotifIcon motif={themeDef.motif} className="w-4 h-4 shrink-0" />
            </span>
            <span className={language === 'ur' ? 'font-urdu' : ''}>{occasionLabel}</span>
          </span>
          <p
            className={`font-medium line-clamp-2 sm:line-clamp-1 leading-snug ${
              language === 'ur' ? 'font-urdu leading-[1.6]' : ''
            }`}
          >
            {customNote.trim() ? customNote : headline}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDismissedTheme(occasionTheme)}
          aria-label="Hide occasion banner for this session"
          className="p-1 rounded-md opacity-80 hover:opacity-100 transition-opacity shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Subtle festive edge accent strip */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] opacity-80"
        style={{
          backgroundImage:
            occasionTheme === 'basant'
              ? 'repeating-linear-gradient(90deg, #facc15 0 18px, #be185d 18px 36px, #059669 36px 54px, #0284c7 54px 72px)'
              : occasionTheme === 'christmas'
                ? 'repeating-linear-gradient(90deg, #dc2626 0 18px, #166534 18px 36px, #facc15 36px 54px)'
                : occasionTheme === 'independence_day' || occasionTheme === 'quaid_day'
                  ? 'repeating-linear-gradient(90deg, #ffffff 0 16px, #15803d 16px 36px)'
                  : 'repeating-linear-gradient(90deg, #d97706 0 22px, #fef3c7 22px 40px)',
        }}
      />
    </div>
  );
}
