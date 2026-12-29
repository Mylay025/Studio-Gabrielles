import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

export function ProductionsSection() {
  const { productionsSection, contact } = siteConfig;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScrollLeft = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScrollLeft - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scrollByCard = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const cardStep = 180;
    const delta = direction === 'right' ? cardStep : -cardStep;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: delta,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <section id="producoes" className="scroll-mt-6 pt-7 pb-8" aria-labelledby="producoes-heading">
      <div className="mb-5 flex items-end justify-between gap-4">
        <h2 id="producoes-heading" className="leading-none">
          <span className="font-sans text-[18px] font-light tracking-[0.03em] text-[#161214]">
            {productionsSection.titlePrefix}
          </span>
          <span className="gold-text-gradient font-serif text-[30px] font-medium italic tracking-[0.015em]">
            {productionsSection.titleAccent}
          </span>
        </h2>

        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver todas as produções no Instagram oficial"
          className="inline-flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-[#9E295C] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
        >
          <span>{productionsSection.viewAllLabel}</span>
          <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
        </a>
      </div>

      {/* Carrossel horizontal com setas sutis para navegação */}
      <div className="relative -mx-5">
        {canScrollLeft ? (
          <button
            type="button"
            onClick={() => scrollByCard('left')}
            aria-label="Ver destaque anterior"
            className="absolute top-1/2 left-1 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-transparent text-[#FDF9FA]/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] transition-all duration-150 hover:scale-105 hover:text-[#F8CBE0] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D]"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.35} aria-hidden="true" />
          </button>
        ) : null}

        <div
          ref={scrollRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1"
          role="region"
          aria-label="Galeria de produções"
        >
          {productionsSection.items.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${productionsSection.cardCaption}: ${item.alt}`}
              className="group relative aspect-[3/4] w-[156px] shrink-0 snap-start overflow-hidden rounded-[20px] border border-[#D6578D]/28 bg-white shadow-[0_10px_24px_-14px_rgba(124,29,70,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA] sm:w-[168px]"
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full"
                imgClassName={`h-full w-full object-cover ${
                  item.objectPosition === 'top' ? 'object-top' : 'object-center'
                } transition-transform duration-300 group-hover:scale-[1.03]`}
                fallbackLabel="Studio Gabrielles"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/10 to-transparent"
                aria-hidden="true"
              />
              <span
                className="absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#F8CBE0]/45 bg-[#161214]/65 text-[#F8CBE0] backdrop-blur-sm"
                aria-hidden="true"
              >
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
              <span className="absolute right-3 bottom-3 left-3 text-[11px] font-medium text-[#FDF9FA]">
                {productionsSection.cardCaption}
              </span>
            </a>
          ))}
        </div>

        {canScrollRight ? (
          <button
            type="button"
            onClick={() => scrollByCard('right')}
            aria-label="Ver próximo destaque"
            className="absolute top-1/2 right-1 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-transparent text-[#FDF9FA]/95 drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] transition-all duration-150 hover:scale-105 hover:text-[#F8CBE0] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D]"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.35} aria-hidden="true" />
          </button>
        ) : null}
      </div>
    </section>
  );
}
