import type { OccasionThemeMotif } from '../utils/kaamLogic';

interface OccasionMotifIconProps {
  motif: OccasionThemeMotif;
  className?: string;
}

export function OccasionMotifIcon({
  motif,
  className = 'w-5 h-5',
}: OccasionMotifIconProps) {
  if (motif === 'none') return null;

  if (motif === 'snowflakes') {
    // Holly / Christmas Snowflake & Starburst
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      </svg>
    );
  }

  if (motif === 'shaheen') {
    // Iqbal Day Shaheen Wing / Star & Quill Crest
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M4 17c4-1 7-4 9-9 1 4 3 6 7 7-3 2-5 4-6 7-3-2-6-3-10-5z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="5.5" r="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (motif === 'crescent_star' || motif === 'azadi') {
    // Crescent & 5-Point Star
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M15.8 5.4A7.2 7.2 0 1 0 18.6 16a6 6 0 1 1-2.8-10.6z"
          fill="currentColor"
        />
        <path
          d="M17.5 6.8l.7 1.4 1.5.2-1.1 1.1.3 1.5-1.4-.7-1.4.7.3-1.5-1.1-1.1 1.5-.2.7-1.4z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (motif === 'kites') {
    // Basant Patang / Kite Diamond
    return (
      <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
        <path
          d="M12 2.5L20 10.5L12 18.5L4 10.5L12 2.5Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M12 2.5v16M4 10.5h16M12 18.5c0 1.8 1.5 2.5 3 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Eid Lantern / Crescent Motif
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2.5v2M8.5 7.5h7l1.2 4.5-1.8 6.5H9.1L7.3 12l1.2-4.5z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <path d="M9 21h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}
