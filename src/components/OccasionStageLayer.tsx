import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import type { OccasionThemeId } from '../types/kaam';
import { normalizeOccasionThemeId } from '../utils/kaamLogic';

interface KiteSpec {
  id: string;
  left: string;
  top: string;
  size: number;
  bodyColor: string;
  accentColor: string;
  animClass: string;
  delay: string;
  duration: string;
  hideOnMobile?: boolean;
}

const BASANT_KITES: KiteSpec[] = [
  {
    id: 'kite-1',
    left: '1.2%',
    top: '16%',
    size: 50,
    bodyColor: '#be185d',
    accentColor: '#facc15',
    animClass: 'animate-kaam-kite-glide',
    delay: '0s',
    duration: '11s',
  },
  {
    id: 'kite-2',
    left: '93%',
    top: '15%',
    size: 56,
    bodyColor: '#f59e0b',
    accentColor: '#be185d',
    animClass: 'animate-kaam-kite-glide-alt',
    delay: '-3s',
    duration: '13s',
  },
  {
    id: 'kite-3',
    left: '1.8%',
    top: '54%',
    size: 42,
    bodyColor: '#059669',
    accentColor: '#fde047',
    animClass: 'animate-kaam-kite-bob',
    delay: '-1.5s',
    duration: '8.5s',
    hideOnMobile: true,
  },
  {
    id: 'kite-4',
    left: '93.5%',
    top: '48%',
    size: 46,
    bodyColor: '#0284c7',
    accentColor: '#fbbf24',
    animClass: 'animate-kaam-kite-glide',
    delay: '-5s',
    duration: '12s',
  },
  {
    id: 'kite-5',
    left: '91%',
    top: '76%',
    size: 44,
    bodyColor: '#ea580c',
    accentColor: '#fef08a',
    animClass: 'animate-kaam-kite-bob',
    delay: '-2.2s',
    duration: '9s',
    hideOnMobile: true,
  },
  {
    id: 'kite-6',
    left: '1.5%',
    top: '80%',
    size: 44,
    bodyColor: '#9333ea',
    accentColor: '#fde047',
    animClass: 'animate-kaam-kite-glide-alt',
    delay: '-4s',
    duration: '10.5s',
  },
];

interface SnowSpec {
  id: string;
  left: string;
  size: number;
  duration: string;
  delay: string;
  opacity: number;
  hideOnMobile?: boolean;
}

const CHRISTMAS_SNOW: SnowSpec[] = [
  { id: 'snow-1', left: '4%', size: 16, duration: '11s', delay: '0s', opacity: 0.72 },
  { id: 'snow-2', left: '12%', size: 11, duration: '14s', delay: '-4s', opacity: 0.55 },
  { id: 'snow-3', left: '21%', size: 18, duration: '10s', delay: '-2s', opacity: 0.68, hideOnMobile: true },
  { id: 'snow-4', left: '31%', size: 12, duration: '15s', delay: '-7s', opacity: 0.52 },
  { id: 'snow-5', left: '44%', size: 14, duration: '12.5s', delay: '-3.5s', opacity: 0.45, hideOnMobile: true },
  { id: 'snow-6', left: '58%', size: 13, duration: '13.5s', delay: '-6s', opacity: 0.48, hideOnMobile: true },
  { id: 'snow-7', left: '70%', size: 17, duration: '10.5s', delay: '-1s', opacity: 0.65 },
  { id: 'snow-8', left: '80%', size: 12, duration: '14.5s', delay: '-8s', opacity: 0.58 },
  { id: 'snow-9', left: '89%', size: 19, duration: '11.5s', delay: '-5s', opacity: 0.75 },
  { id: 'snow-10', left: '95%', size: 13, duration: '13s', delay: '-2.5s', opacity: 0.62 },
];

const AZADI_FLOATS = [
  { id: 'az-1', left: '1.8%', top: '22%', size: 28, delay: '0s', duration: '9s' },
  { id: 'az-2', left: '94%', top: '24%', size: 32, delay: '-2.5s', duration: '10s' },
  { id: 'az-3', left: '2%', top: '68%', size: 24, delay: '-4s', duration: '11s' },
  { id: 'az-4', left: '94%', top: '72%', size: 26, delay: '-1.2s', duration: '8.5s' },
];

const EID_LANTERNS = [
  { id: 'lan-1', left: '1.2%', height: 78, delay: '0s', duration: '4.6s', color: '#046c4e' },
  { id: 'lan-2', left: '4.4%', height: 56, delay: '-1.8s', duration: '5.2s', color: '#b45309', hideOnMobile: true },
  { id: 'lan-3', left: '92.2%', height: 58, delay: '-1.1s', duration: '4.8s', color: '#b45309', hideOnMobile: true },
  { id: 'lan-4', left: '95.5%', height: 82, delay: '-2.4s', duration: '5.4s', color: '#046c4e' },
];

const EID_STARS = [
  { id: 'star-1', left: '2.4%', top: '42%', size: 18, delay: '0s' },
  { id: 'star-2', left: '94.5%', top: '38%', size: 20, delay: '-1.3s' },
  { id: 'star-3', left: '2%', top: '72%', size: 16, delay: '-2.1s' },
  { id: 'star-4', left: '94%', top: '74%', size: 18, delay: '-0.7s' },
];

function PatangKiteSvg({
  size,
  bodyColor,
  accentColor,
}: {
  size: number;
  bodyColor: string;
  accentColor: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.45}
      viewBox="0 0 64 92"
      fill="none"
      aria-hidden="true"
    >
      {/* Flowing kite thread */}
      <path
        d="M32 48 C27 64, 41 74, 30 91"
        stroke="rgba(15, 23, 42, 0.25)"
        strokeWidth="1.2"
        strokeDasharray="3 2"
        strokeLinecap="round"
      />
      {/* Kite triangular tail (Funda) */}
      <path d="M32 48 L25 60 L39 60 Z" fill={accentColor} stroke="#ffffff" strokeWidth="1.1" />
      {/* Diamond Patang body */}
      <path d="M32 4 L58 26 L32 48 L6 26 Z" fill={bodyColor} stroke="#ffffff" strokeWidth="1.8" />
      {/* Inner contrast diamond */}
      <path d="M32 13 L45 26 L32 39 L19 26 Z" fill={accentColor} opacity="0.88" />
      {/* Bamboo cross spars (Tilla & Kamaan) */}
      <path d="M32 4 V48" stroke="#ffffff" strokeWidth="1.3" opacity="0.9" />
      <path d="M6 26 Q32 18 58 26" stroke="#ffffff" strokeWidth="1.3" fill="none" opacity="0.9" />
    </svg>
  );
}

function SnowCrystalSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
        stroke="#b91c1c"
        strokeOpacity="0.45"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="#166534" fillOpacity="0.55" />
    </svg>
  );
}

function FanoosLanternSvg({ color, height }: { color: string; height: number }) {
  return (
    <svg
      width={Math.round(height * 0.56)}
      height={height}
      viewBox="0 0 56 100"
      fill="none"
      aria-hidden="true"
    >
      <line x1="28" y1="0" x2="28" y2="22" stroke="#92400e" strokeWidth="1.6" />
      <circle cx="28" cy="24" r="3" stroke={color} strokeWidth="1.6" fill="#fef3c7" />
      <path d="M18 30 L38 30 L44 42 L38 74 L18 74 L12 42 Z" fill={color} stroke="#d97706" strokeWidth="1.6" />
      <path d="M21 42 L35 42 L33 66 L23 66 Z" fill="#fef08a" className="animate-kaam-twinkle" />
      <path d="M20 74 L36 74 L32 82 L24 82 Z" fill="#b45309" />
      <circle cx="28" cy="87" r="2.4" fill="#d97706" />
    </svg>
  );
}

function CrescentStarWatermarkSvg({
  color,
  size = 56,
}: {
  color: string;
  size?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M40 12 A21 21 0 1 0 51 43 A17 17 0 1 1 40 12 Z"
        fill={color}
      />
      <path
        d="M45 19 L47.2 23.6 L52.2 24.3 L48.6 27.8 L49.5 32.8 L45 30.4 L40.5 32.8 L41.4 27.8 L37.8 24.3 L42.8 23.6 Z"
        fill={color}
      />
    </svg>
  );
}

function ShaheenFalconSvg({ size = 84, color = '#b45309' }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.62)}
      viewBox="0 0 120 74"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 42 C28 18, 46 10, 62 24 C74 8, 94 6, 112 18 C98 26, 86 30, 74 42 L86 58 L66 50 L54 64 L50 48 C36 44, 24 44, 10 42 Z"
        fill={color}
        fillOpacity="0.82"
        stroke="#064e3b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="62" cy="14" r="3.5" fill="#d97706" />
    </svg>
  );
}

/**
 * Full-viewport ambient atmospheric layer reacting to active `data-occasion-theme`.
 * Strictly pointer-events-none and compositor-only animations; renders null in `simple` look.
 */
export function OccasionStageLayer() {
  const { occasionTheme } = useTheme();
  const [domTheme, setDomTheme] = useState<OccasionThemeId>(occasionTheme);

  useEffect(() => {
    setDomTheme(occasionTheme);
  }, [occasionTheme]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const syncFromAttr = () => {
      const attr = root.getAttribute('data-occasion-theme');
      setDomTheme(attr ? normalizeOccasionThemeId(attr) : 'simple');
    };
    syncFromAttr();
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'attributes' && m.attributeName === 'data-occasion-theme') {
          syncFromAttr();
        }
      }
    });
    observer.observe(root, { attributes: true, attributeFilter: ['data-occasion-theme'] });
    return () => observer.disconnect();
  }, []);

  if (domTheme === 'simple') return null;

  return (
    <div
      key={domTheme}
      data-testid="occasion-stage-layer"
      data-occasion={domTheme}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-30 select-none kaam-stage-crossfade"
    >
      {domTheme === 'basant' && (
        <>
          {BASANT_KITES.map((kite) => (
            <div
              key={kite.id}
              className={`absolute ${kite.animClass} ${
                kite.hideOnMobile ? 'hidden md:block' : 'opacity-80 sm:opacity-90'
              }`}
              style={{
                left: kite.left,
                top: kite.top,
                animationDelay: kite.delay,
                animationDuration: kite.duration,
              }}
            >
              <PatangKiteSvg
                size={kite.size}
                bodyColor={kite.bodyColor}
                accentColor={kite.accentColor}
              />
            </div>
          ))}
        </>
      )}

      {domTheme === 'christmas' && (
        <>
          {CHRISTMAS_SNOW.map((flake) => (
            <div
              key={flake.id}
              className={`absolute -top-10 animate-kaam-snow-fall ${
                flake.hideOnMobile ? 'hidden md:block' : ''
              }`}
              style={{
                left: flake.left,
                opacity: flake.opacity,
                animationDelay: flake.delay,
                animationDuration: flake.duration,
              }}
            >
              <SnowCrystalSvg size={flake.size} />
            </div>
          ))}
          {/* Subtle holly corner wreath marks */}
          <div className="hidden lg:block absolute bottom-24 right-5 opacity-45">
            <svg width="88" height="88" viewBox="0 0 88 88" fill="none">
              <path
                d="M44 10 C32 22, 22 36, 16 58 L72 58 C66 36, 56 22, 44 10 Z"
                fill="#166534"
              />
              <path d="M44 22 C36 32, 28 42, 22 58 L66 58 C60 42, 52 32, 44 22 Z" fill="#15803d" />
              <rect x="39" y="58" width="10" height="14" rx="2" fill="#7f1d1d" />
              <circle cx="44" cy="10" r="4" fill="#facc15" className="animate-kaam-twinkle" />
              <circle cx="38" cy="38" r="2.6" fill="#dc2626" />
              <circle cx="50" cy="46" r="2.6" fill="#facc15" />
            </svg>
          </div>
        </>
      )}

      {domTheme === 'independence_day' && (
        <>
          {AZADI_FLOATS.map((item) => (
            <div
              key={item.id}
              className="absolute animate-kaam-azadi-rise opacity-30 sm:opacity-40"
              style={{
                left: item.left,
                top: item.top,
                animationDelay: item.delay,
                animationDuration: item.duration,
              }}
            >
              <CrescentStarWatermarkSvg color="#01411c" size={item.size} />
            </div>
          ))}
          {/* Minar-e-Pakistan architectural corner silhouette */}
          <div className="hidden lg:block absolute bottom-24 right-5 opacity-30">
            <svg width="96" height="128" viewBox="0 0 96 128" fill="none">
              <path d="M48 8 L54 78 L42 78 Z" fill="#01411c" />
              <ellipse cx="48" cy="36" rx="11" ry="3.5" fill="#15803d" />
              <ellipse cx="48" cy="54" rx="14" ry="4" fill="#15803d" />
              <path d="M24 114 C32 92, 40 80, 48 76 C56 80, 64 92, 72 114 Z" fill="#01411c" />
              <rect x="16" y="114" width="64" height="8" rx="3" fill="#01411c" />
              <circle cx="72" cy="22" r="10" fill="#15803d" fillOpacity="0.22" />
            </svg>
          </div>
        </>
      )}

      {domTheme === 'quaid_day' && (
        <>
          <div className="hidden md:block absolute top-32 right-6 opacity-25 animate-kaam-kite-bob">
            <CrescentStarWatermarkSvg color="#01411c" size={72} />
          </div>
          <div className="hidden lg:block absolute bottom-6 left-6 opacity-20 animate-kaam-slow-orbit">
            <svg width="84" height="84" viewBox="0 0 84 84" fill="none">
              <polygon
                points="42,4 51,29 78,29 56,45 64,71 42,56 20,71 28,45 6,29 33,29"
                stroke="#a16207"
                strokeWidth="1.8"
                fill="#01411c"
                fillOpacity="0.2"
              />
            </svg>
          </div>
          <div className="hidden lg:block absolute bottom-24 right-6 opacity-35">
            <svg width="110" height="44" viewBox="0 0 110 44" fill="none">
              <rect x="2" y="6" width="24" height="32" rx="2" fill="#ffffff" stroke="#01411c" strokeWidth="1.5" />
              <rect x="26" y="6" width="80" height="32" rx="2" fill="#01411c" />
              <path d="M68 13 A10 10 0 1 0 74 29 A8 8 0 1 1 68 13 Z" fill="#ffffff" />
              <circle cx="74" cy="19" r="2.2" fill="#ffffff" />
            </svg>
          </div>
        </>
      )}

      {domTheme === 'iqbal_day' && (
        <>
          <div
            className="hidden sm:block absolute top-28 right-8 opacity-55 animate-kaam-shaheen-soar"
          >
            <ShaheenFalconSvg size={92} color="#b45309" />
          </div>
          <div
            className="hidden lg:block absolute bottom-10 left-8 opacity-25 animate-kaam-slow-orbit"
          >
            <svg width="92" height="92" viewBox="0 0 92 92" fill="none">
              <rect x="19" y="19" width="54" height="54" stroke="#b45309" strokeWidth="1.5" fill="none" />
              <rect
                x="19"
                y="19"
                width="54"
                height="54"
                transform="rotate(45 46 46)"
                stroke="#064e3b"
                strokeWidth="1.5"
                fill="none"
              />
              <circle cx="46" cy="46" r="10" stroke="#b45309" strokeWidth="1.5" fill="#fef3c7" />
            </svg>
          </div>
          {AZADI_FLOATS.slice(0, 3).map((spark) => (
            <div
              key={spark.id}
              className="absolute animate-kaam-twinkle opacity-50"
              style={{
                left: spark.left,
                top: spark.top,
                animationDelay: spark.delay,
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 0 L9.8 6.2 L16 8 L9.8 9.8 L8 16 L6.2 9.8 L0 8 L6.2 6.2 Z" fill="#d97706" />
              </svg>
            </div>
          ))}
        </>
      )}

      {domTheme === 'eid' && (
        <>
          {EID_LANTERNS.map((lan) => (
            <div
              key={lan.id}
              className={`hidden sm:block absolute top-[106px] animate-kaam-lantern-sway origin-top ${
                lan.hideOnMobile ? 'hidden lg:block' : 'opacity-85'
              }`}
              style={{
                left: lan.left,
                animationDelay: lan.delay,
                animationDuration: lan.duration,
              }}
            >
              <FanoosLanternSvg color={lan.color} height={lan.height} />
            </div>
          ))}
          {EID_STARS.map((star) => (
            <div
              key={star.id}
              className="hidden sm:block absolute animate-kaam-twinkle opacity-65"
              style={{
                left: star.left,
                top: star.top,
                animationDelay: star.delay,
              }}
            >
              <svg width={star.size} height={star.size} viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z"
                  fill="#d97706"
                />
              </svg>
            </div>
          ))}
        </>
      )}
    </div>
  );
}

/**
 * Compact, self-contained animated festival visual scene rendered inside the Admin
 * Console header and Hero showcase when a festival theme is active.
 */
export function OccasionHeaderArtwork({
  themeId,
  className = '',
}: {
  themeId?: OccasionThemeId;
  className?: string;
}) {
  const { occasionTheme } = useTheme();
  const active = themeId ?? occasionTheme;

  if (active === 'simple') return null;

  return (
    <div
      data-testid="occasion-header-artwork"
      data-occasion={active}
      aria-hidden="true"
      className={`relative overflow-hidden rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2 flex items-center gap-2.5 shrink-0 ${className}`}
    >
      {active === 'basant' && (
        <div className="flex items-center gap-2">
          <div className="animate-kaam-kite-bob">
            <PatangKiteSvg size={28} bodyColor="#be185d" accentColor="#facc15" />
          </div>
          <div className="animate-kaam-kite-bob" style={{ animationDelay: '-1.8s' }}>
            <PatangKiteSvg size={24} bodyColor="#f59e0b" accentColor="#be185d" />
          </div>
          <div className="animate-kaam-kite-bob" style={{ animationDelay: '-0.9s' }}>
            <PatangKiteSvg size={22} bodyColor="#059669" accentColor="#fde047" />
          </div>
        </div>
      )}

      {active === 'christmas' && (
        <div className="flex items-center gap-2">
          <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <path d="M18 4 L30 27 H6 Z" fill="#166534" />
            <rect x="15.5" y="27" width="5" height="5" fill="#7f1d1d" />
            <circle cx="18" cy="4" r="2.2" fill="#facc15" className="animate-kaam-twinkle" />
            <circle cx="14" cy="19" r="1.8" fill="#dc2626" className="animate-kaam-twinkle" />
            <circle cx="22" cy="22" r="1.8" fill="#facc15" className="animate-kaam-twinkle" />
          </svg>
          <div className="animate-kaam-slow-orbit">
            <SnowCrystalSvg size={22} />
          </div>
        </div>
      )}

      {active === 'iqbal_day' && (
        <div className="flex items-center gap-2">
          <div className="animate-kaam-kite-bob">
            <ShaheenFalconSvg size={50} color="#b45309" />
          </div>
          <div className="animate-kaam-slow-orbit">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <rect x="4" y="4" width="16" height="16" stroke="#064e3b" strokeWidth="1.5" />
              <rect x="4" y="4" width="16" height="16" transform="rotate(45 12 12)" stroke="#b45309" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      )}

      {(active === 'quaid_day' || active === 'independence_day') && (
        <div className="flex items-center gap-2.5">
          <div className="animate-kaam-flag-wave">
            <svg width="46" height="30" viewBox="0 0 46 30" fill="none">
              <rect x="1" y="2" width="11" height="26" fill="#ffffff" stroke="#01411c" strokeWidth="1.2" />
              <rect x="12" y="2" width="33" height="26" fill="#01411c" />
              <path d="M29 7.5 A7 7 0 1 0 33 19.5 A5.5 5.5 0 1 1 29 7.5 Z" fill="#ffffff" />
              <circle cx="33" cy="12" r="1.8" fill="#ffffff" />
            </svg>
          </div>
          <div className="animate-kaam-twinkle">
            <CrescentStarWatermarkSvg color="#01411c" size={26} />
          </div>
        </div>
      )}

      {active === 'eid' && (
        <div className="flex items-center gap-2">
          <div className="animate-kaam-lantern-sway origin-top">
            <FanoosLanternSvg color="#046c4e" height={38} />
          </div>
          <div className="animate-kaam-twinkle">
            <CrescentStarWatermarkSvg color="#b45309" size={26} />
          </div>
        </div>
      )}
    </div>
  );
}
