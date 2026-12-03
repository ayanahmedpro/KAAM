import {
  Droplets,
  Hammer,
  HardHat,
  Layers,
  Paintbrush,
  Shirt,
  Sparkles,
  ThermometerSnowflake,
  Zap,
} from 'lucide-react';
import type { ServiceTradeId } from '../types/kaam';

export function TradeIcon({
  trade,
  className = 'w-5 h-5',
}: {
  trade: ServiceTradeId;
  className?: string;
}) {
  switch (trade) {
    case 'plumber':
      return <Droplets className={className} aria-hidden="true" />;
    case 'carpenter':
      return <Hammer className={className} aria-hidden="true" />;
    case 'cleaner':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'ironer':
      return <Shirt className={className} aria-hidden="true" />;
    case 'electrician':
      return <Zap className={className} aria-hidden="true" />;
    case 'painter':
      return <Paintbrush className={className} aria-hidden="true" />;
    case 'ac_repair':
      return <ThermometerSnowflake className={className} aria-hidden="true" />;
    case 'other':
      return <Layers className={className} aria-hidden="true" />;
    case 'handyman':
    default:
      return <HardHat className={className} aria-hidden="true" />;
  }
}
