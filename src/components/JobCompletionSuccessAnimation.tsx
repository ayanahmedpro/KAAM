import { motion, useReducedMotion } from 'motion/react';

interface JobCompletionSuccessAnimationProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const CONTAINER_SIZES = {
  sm: 'w-11 h-11',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
} as const;

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

export function JobCompletionSuccessAnimation({
  size = 'lg',
  className = '',
}: JobCompletionSuccessAnimationProps) {
  const prefersReducedMotion = useReducedMotion();
  const sizeCls = CONTAINER_SIZES[size];

  return (
    <div
      data-testid="job-completion-lottie-animation"
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center shrink-0 select-none ${sizeCls} ${className}`}
    >
      <motion.svg
        viewBox="0 0 120 120"
        fill="none"
        className="w-full h-full overflow-visible"
        initial={prefersReducedMotion ? false : 'hidden'}
        animate="visible"
      >
        {/* Expanding outer radial halo (Lottie-style ripple) */}
        <motion.circle
          cx="60"
          cy="60"
          r="46"
          stroke="#0F766E"
          strokeWidth="2.5"
          variants={{
            hidden: { scale: 0.55, opacity: 0 },
            visible: {
              scale: [0.6, 1.18, 1.28],
              opacity: [0, 0.45, 0],
              transition: {
                duration: 0.95,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          style={{ transformOrigin: '60px 60px' }}
        />

        {/* Secondary warm amber accent ring */}
        <motion.circle
          cx="60"
          cy="60"
          r="39"
          stroke="#D97706"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          variants={{
            hidden: { scale: 0.7, opacity: 0, rotate: -30 },
            visible: {
              scale: [0.7, 1.05, 1],
              opacity: [0, 0.65, 0.35],
              rotate: 0,
              transition: {
                duration: 0.85,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          style={{ transformOrigin: '60px 60px' }}
        />

        {/* Radiating celebratory burst sparks */}
        {SPARK_ANGLES.map((angle, idx) => {
          const rad = (angle * Math.PI) / 180;
          const x1 = 60 + Math.cos(rad) * 40;
          const y1 = 60 + Math.sin(rad) * 40;
          const x2 = 60 + Math.cos(rad) * 53;
          const y2 = 60 + Math.sin(rad) * 53;
          const dotX = 60 + Math.cos(rad + 0.22) * 48;
          const dotY = 60 + Math.sin(rad + 0.22) * 48;
          const isAmber = idx % 2 === 1;

          return (
            <g key={angle}>
              <motion.line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isAmber ? '#D97706' : '#059669'}
                strokeWidth="2.5"
                strokeLinecap="round"
                variants={{
                  hidden: { pathLength: 0, opacity: 0 },
                  visible: {
                    pathLength: [0, 1, 0],
                    opacity: [0, 1, 0],
                    transition: {
                      duration: 0.75,
                      delay: 0.18 + idx * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              />
              <motion.circle
                cx={dotX}
                cy={dotY}
                r={isAmber ? 2.4 : 2}
                fill={isAmber ? '#F59E0B' : '#0F766E'}
                variants={{
                  hidden: { scale: 0, opacity: 0 },
                  visible: {
                    scale: [0, 1.25, 0],
                    opacity: [0, 0.9, 0],
                    transition: {
                      duration: 0.8,
                      delay: 0.24 + idx * 0.03,
                      ease: 'easeOut',
                    },
                  },
                }}
                style={{ transformOrigin: `${dotX}px ${dotY}px` }}
              />
            </g>
          );
        })}

        {/* Inner filled seal background with spring bounce */}
        <motion.circle
          cx="60"
          cy="60"
          r="30"
          fill="#0F766E"
          variants={{
            hidden: { scale: 0.3, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: {
                type: 'spring',
                stiffness: 340,
                damping: 18,
                delay: 0.06,
              },
            },
          }}
          style={{ transformOrigin: '60px 60px' }}
        />

        {/* Crisp inner border stroke draw */}
        <motion.circle
          cx="60"
          cy="60"
          r="33.5"
          stroke="#10B981"
          strokeWidth="2.5"
          strokeLinecap="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: {
                duration: 0.5,
                delay: 0.12,
                ease: [0.16, 1, 0.3, 1],
              },
            },
          }}
          style={{ transformOrigin: '60px 60px', rotate: -90 }}
        />

        {/* Animated Checkmark Draw */}
        <motion.path
          d="M46 60.5L55.5 70L75 50.5"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            visible: {
              pathLength: 1,
              opacity: 1,
              transition: {
                pathLength: {
                  duration: 0.42,
                  delay: 0.26,
                  ease: [0.16, 1, 0.3, 1],
                },
                opacity: { duration: 0.15, delay: 0.26 },
              },
            },
          }}
        />
      </motion.svg>
    </div>
  );
}
