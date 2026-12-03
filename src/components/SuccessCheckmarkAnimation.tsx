interface SuccessCheckmarkAnimationProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES = {
  sm: 'w-7 h-7',
  md: 'w-11 h-11',
  lg: 'w-14 h-14',
} as const;

export function SuccessCheckmarkAnimation({
  size = 'md',
  className = '',
}: SuccessCheckmarkAnimationProps) {
  const sizeCls = SIZE_CLASSES[size];
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-emerald-50 text-teal-700 shrink-0 animate-kaam-success-pop ${sizeCls} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 56 56" fill="none" className="w-full h-full">
        <circle
          cx="28"
          cy="28"
          r="25"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="text-teal-600 animate-kaam-check-circle"
        />
        <path
          d="M17.5 28.5L24.5 35.5L39 21"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-teal-700 animate-kaam-check-mark"
        />
      </svg>
    </span>
  );
}
