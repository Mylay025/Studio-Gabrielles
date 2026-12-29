import type { SVGProps } from 'react';
import {
  Brush,
  Calendar,
  Crown,
  Eye,
  Flower2,
  Gem,
  Heart,
  Home,
  Info,
  Instagram,
  Palette,
  ReceiptText,
  Sparkles,
  Star,
} from 'lucide-react';
import type { HighlightIconName, ServiceIconName } from '../config/siteConfig';

export function WhatsAppIcon({ className = 'w-6 h-6', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M3 21l1.65-3.8A9 9 0 1 1 8.4 20.1L3 21Z" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1Zm0 0a5 5 0 0 0 5 5m0 0h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1Z" />
    </svg>
  );
}

export function VanityMirrorIcon({ className = 'w-4 h-4', ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <path d="M7 11a5 5 0 0 1 10 0v5H7v-5Z" />
      <path d="M5 16h14" />
      <path d="M9 19h6" />
      <path d="M12 16v3" />
      <path d="M9.5 10.5l2-2" />
    </svg>
  );
}

interface HighlightIconProps {
  name: HighlightIconName;
  className?: string;
}

export function HighlightIcon({ name, className = 'w-5 h-5' }: HighlightIconProps) {
  switch (name) {
    case 'calendar':
      return <Calendar className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'receipt':
      return <ReceiptText className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'star':
      return <Star className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'info':
    default:
      return <Info className={className} strokeWidth={1.7} aria-hidden="true" />;
  }
}

interface ServiceIconProps {
  name: ServiceIconName;
  className?: string;
}

export function ServiceIcon({ name, className = 'w-4 h-4' }: ServiceIconProps) {
  switch (name) {
    case 'heart':
      return <Heart className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'brush':
      return <Brush className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'eye':
      return <Eye className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'home':
      return <Home className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'mirror':
      return <VanityMirrorIcon className={className} />;
    case 'flower':
      return <Flower2 className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'gem':
      return <Gem className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'sparkles':
    default:
      return <Sparkles className={className} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function FloatingIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return <WhatsAppIcon className={className} />;
}
