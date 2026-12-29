import { siteConfig } from '../config/siteConfig';
import { FloatingIcon } from './BrandIcons';

export function FloatingContactButton() {
  const { floatingButton } = siteConfig;

  return (
    <a
      href={floatingButton.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={floatingButton.ariaLabel}
      className="fixed right-5 bottom-5 z-40 flex h-[56px] w-[56px] items-center justify-center rounded-full bg-[#161214] text-[#F8CBE0] shadow-[0_12px_26px_-6px_rgba(158,41,92,0.42)] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
    >
      <FloatingIcon className="h-6 w-6" />
    </a>
  );
}
