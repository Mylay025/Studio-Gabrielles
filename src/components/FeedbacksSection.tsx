import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { SafeImage } from './SafeImage';

const MIN_ZOOM = 1;
const MAX_ZOOM = 3.5;
const ZOOM_STEP = 0.5;

interface Offset {
  x: number;
  y: number;
}

function clampZoom(value: number): number {
  return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Math.round(value * 100) / 100));
}

export function FeedbacksSection() {
  const { feedbacksSection, contact } = siteConfig;
  const { items } = feedbacksSection;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<Offset>({ x: 0, y: 0 });
  const [isInteracting, setIsInteracting] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(
    null,
  );
  const didDragRef = useRef(false);
  const pinchStartRef = useRef<{ distance: number; zoom: number } | null>(null);
  const zoomRef = useRef(1);
  const offsetRef = useRef<Offset>({ x: 0, y: 0 });

  zoomRef.current = zoom;
  offsetRef.current = offset;

  const isOpen = activeIndex !== null && items.length > 0;
  const activeItem = isOpen && activeIndex !== null ? items[activeIndex] : null;

  const clampOffset = useCallback((next: Offset, scale: number): Offset => {
    const el = viewportRef.current;
    if (!el || scale <= 1) {
      return { x: 0, y: 0 };
    }
    const maxX = ((scale - 1) * el.clientWidth) / 2;
    const maxY = ((scale - 1) * el.clientHeight) / 2;
    return {
      x: Math.max(-maxX, Math.min(maxX, next.x)),
      y: Math.max(-maxY, Math.min(maxY, next.y)),
    };
  }, []);

  const resetZoom = useCallback(() => {
    setZoom(1);
    setOffset({ x: 0, y: 0 });
    setIsInteracting(false);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    resetZoom();
  }, [resetZoom]);

  const showPrevious = useCallback(() => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev - 1 + items.length) % items.length));
    resetZoom();
  }, [items.length, resetZoom]);

  const showNext = useCallback(() => {
    if (items.length === 0) return;
    setActiveIndex((prev) => (prev === null ? 0 : (prev + 1) % items.length));
    resetZoom();
  }, [items.length, resetZoom]);

  const applyZoom = useCallback(
    (targetZoom: number, focalClientX?: number, focalClientY?: number) => {
      const nextZoom = clampZoom(targetZoom);
      const prevZoom = zoomRef.current;
      const el = viewportRef.current;

      if (nextZoom <= 1 || !el) {
        setZoom(1);
        setOffset({ x: 0, y: 0 });
        return;
      }

      if (focalClientX !== undefined && focalClientY !== undefined && prevZoom !== nextZoom) {
        const rect = el.getBoundingClientRect();
        const cx = focalClientX - (rect.left + rect.width / 2);
        const cy = focalClientY - (rect.top + rect.height / 2);
        const ratio = nextZoom / prevZoom;
        const nextOffset = {
          x: cx - (cx - offsetRef.current.x) * ratio,
          y: cy - (cy - offsetRef.current.y) * ratio,
        };
        setZoom(nextZoom);
        setOffset(clampOffset(nextOffset, nextZoom));
      } else {
        setZoom(nextZoom);
        setOffset((prev) => clampOffset(prev, nextZoom));
      }
    },
    [clampOffset],
  );

  // Bloqueio de scroll do body e atalhos de teclado
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrevious();
      } else if (event.key === 'ArrowRight') {
        showNext();
      } else if (event.key === '+' || event.key === '=') {
        applyZoom(zoomRef.current + ZOOM_STEP);
      } else if (event.key === '-') {
        applyZoom(zoomRef.current - ZOOM_STEP);
      } else if (event.key === '0') {
        resetZoom();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [applyZoom, closeLightbox, isOpen, resetZoom, showNext, showPrevious]);

  // Roda do mouse com { passive: false }
  useEffect(() => {
    const el = viewportRef.current;
    if (!isOpen || !el) return;

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault();
      const delta = event.deltaY < 0 ? ZOOM_STEP : -ZOOM_STEP;
      applyZoom(zoomRef.current + delta, event.clientX, event.clientY);
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', handleWheel);
    };
  }, [applyZoom, isOpen]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch') return;
    didDragRef.current = false;
    if (zoomRef.current <= 1) return;
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      originX: offsetRef.current.x,
      originY: offsetRef.current.y,
    };
    setIsInteracting(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current || zoomRef.current <= 1) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      didDragRef.current = true;
    }
    setOffset(
      clampOffset(
        { x: dragStartRef.current.originX + dx, y: dragStartRef.current.originY + dy },
        zoomRef.current,
      ),
    );
  };

  const handlePointerUp = () => {
    dragStartRef.current = null;
    setIsInteracting(false);
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    didDragRef.current = false;
    if (event.touches.length === 2) {
      const [t1, t2] = [event.touches[0], event.touches[1]];
      const distance = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      pinchStartRef.current = { distance, zoom: zoomRef.current };
      dragStartRef.current = null;
      setIsInteracting(true);
    } else if (event.touches.length === 1 && zoomRef.current > 1) {
      const touch = event.touches[0];
      dragStartRef.current = {
        x: touch.clientX,
        y: touch.clientY,
        originX: offsetRef.current.x,
        originY: offsetRef.current.y,
      };
      setIsInteracting(true);
    }
  };

  const handleTouchMove = (event: React.TouchEvent<HTMLDivElement>) => {
    if (event.touches.length === 2 && pinchStartRef.current) {
      const [t1, t2] = [event.touches[0], event.touches[1]];
      const distance = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      if (pinchStartRef.current.distance > 0) {
        const scaleRatio = distance / pinchStartRef.current.distance;
        const midX = (t1.clientX + t2.clientX) / 2;
        const midY = (t1.clientY + t2.clientY) / 2;
        applyZoom(pinchStartRef.current.zoom * scaleRatio, midX, midY);
        didDragRef.current = true;
      }
    } else if (event.touches.length === 1 && dragStartRef.current && zoomRef.current > 1) {
      const touch = event.touches[0];
      const dx = touch.clientX - dragStartRef.current.x;
      const dy = touch.clientY - dragStartRef.current.y;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
        didDragRef.current = true;
      }
      setOffset(
        clampOffset(
          { x: dragStartRef.current.originX + dx, y: dragStartRef.current.originY + dy },
          zoomRef.current,
        ),
      );
    }
  };

  const handleTouchEnd = () => {
    pinchStartRef.current = null;
    dragStartRef.current = null;
    setIsInteracting(false);
  };

  const handleImageClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (zoomRef.current > 1) {
      resetZoom();
    } else {
      applyZoom(2, event.clientX, event.clientY);
    }
  };

  return (
    <section id="feedbacks" className="scroll-mt-6 pt-8 pb-7" aria-labelledby="feedbacks-heading">
      <div className="mb-5 flex items-end justify-between gap-3">
        <h2 id="feedbacks-heading" className="leading-none">
          <span className="font-sans text-[17px] font-light tracking-[0.02em] text-[#161214]">
            {feedbacksSection.titlePrefix}
          </span>
          <span className="gold-text-gradient font-serif text-[27px] font-medium italic tracking-[0.015em]">
            {feedbacksSection.titleAccent}
          </span>
        </h2>

        {items.length > 0 ? (
          <button
            type="button"
            onClick={() => {
              setActiveIndex(0);
              resetZoom();
            }}
            className="inline-flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-[#9E295C] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
          >
            <span>{feedbacksSection.viewAllLabel}</span>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </button>
        ) : (
          <a
            href={contact.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-0.5 text-[12.5px] font-semibold text-[#9E295C] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
          >
            <span>{feedbacksSection.viewAllLabel}</span>
            <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          </a>
        )}
      </div>

      {items.length > 0 ? (
        <div
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1"
          role="region"
          aria-label="Carrossel de feedbacks das clientes"
        >
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveIndex(index);
                resetZoom();
              }}
              aria-label={`Ampliar feedback ${index + 1} de ${items.length}: ${item.alt}`}
              className="group relative aspect-[2/3] w-[192px] shrink-0 snap-start overflow-hidden rounded-[20px] border border-[#D6578D]/30 bg-white shadow-[0_10px_24px_-14px_rgba(124,29,70,0.22)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
            >
              <SafeImage
                src={item.imageUrl}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                fallbackLabel="Feedback"
              />
              <span
                className="pointer-events-none absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full border border-[#F8CBE0]/45 bg-[#161214]/60 text-[#FAD8E7] backdrop-blur-sm"
                aria-hidden="true"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1"
          role="region"
          aria-label="Espaço para feedbacks das clientes"
        >
          {[
            { id: 'fb-slot-1', title: 'Feedbacks reais', subtitle: 'Em breve por aqui' },
            { id: 'fb-slot-2', title: 'Experiências', subtitle: 'Espaço reservado' },
            { id: 'fb-slot-3', title: 'Bastidores', subtitle: '@studiogabrielles' },
            { id: 'fb-slot-4', title: 'Avaliações', subtitle: 'Confira no perfil' },
          ].map((slot) => (
            <a
              key={slot.id}
              href={contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${slot.title} — ${feedbacksSection.emptyCtaLabel}`}
              className="group relative flex aspect-[3/4] w-[162px] shrink-0 snap-start flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#D6578D]/28 bg-gradient-to-b from-[#FFFFFF] via-[#FCF1F6] to-[#F5DDE7] px-4 text-center shadow-[0_10px_24px_-14px_rgba(124,29,70,0.22)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
            >
              <div
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(214,87,141,0.16)_0%,rgba(253,249,250,0)_70%)]"
                aria-hidden="true"
              />

              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="gold-text-gradient font-serif text-[21px] font-medium italic leading-tight">
                  {slot.title}
                </span>
                <span className="text-[11px] font-normal text-[#63545A]">
                  {slot.subtitle}
                </span>
              </div>

              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#161214]/75 via-[#161214]/15 to-transparent"
                aria-hidden="true"
              />
              <span className="absolute right-3 bottom-3 left-3 text-left text-[11px] font-medium text-[#FDF9FA]">
                Ver no Instagram
              </span>
            </a>
          ))}
        </div>
      )}

      {/* Lightbox em tela cheia com zoom 1x-3.5x, roda do mouse, pinça e arraste */}
      {isOpen && activeItem && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada de feedback"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#120D10]/88 p-4 backdrop-blur-sm"
        >
          <div className="flex h-full w-full max-w-[440px] flex-col justify-between gap-4">
            {/* Barra superior */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-semibold tabular-nums text-[#F8CBE0]">
                {activeIndex + 1} / {items.length}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => applyZoom(zoom - ZOOM_STEP)}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label="Diminuir zoom"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8CBE0]/35 bg-white/10 text-[#FDF9FA] transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE6E9E]"
                >
                  <ZoomOut className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={resetZoom}
                  aria-label="Resetar zoom para 100%"
                  className="flex h-9 min-w-[52px] items-center justify-center rounded-full border border-[#F8CBE0]/35 bg-white/10 px-2.5 text-[11.5px] font-semibold tabular-nums text-[#F8CBE0] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE6E9E]"
                >
                  {Math.round(zoom * 100)}%
                </button>

                <button
                  type="button"
                  onClick={() => applyZoom(zoom + ZOOM_STEP)}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label="Aumentar zoom"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8CBE0]/35 bg-white/10 text-[#FDF9FA] transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE6E9E]"
                >
                  <ZoomIn className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Fechar visualização"
                  className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-[#F8CBE0]/35 bg-white/12 text-[#FDF9FA] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE6E9E]"
                >
                  <X className="h-5 w-5" strokeWidth={1.85} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Área da imagem com suporte a drag, wheel e pinch */}
            <div
              ref={viewportRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onTouchCancel={handleTouchEnd}
              onClick={handleImageClick}
              className="relative flex flex-1 touch-none items-center justify-center overflow-hidden rounded-[18px] border border-[#D6578D]/40 bg-black/25 shadow-[0_24px_50px_rgba(0,0,0,0.45)] select-none"
              style={{ cursor: zoom > 1 ? (isInteracting ? 'grabbing' : 'grab') : 'zoom-in' }}
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.alt}
                draggable={false}
                referrerPolicy="no-referrer"
                style={{
                  transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${zoom})`,
                  transition: isInteracting ? 'none' : 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="max-h-full max-w-full object-contain will-change-transform"
              />
            </div>

            {/* Botões anterior e próximo */}
            <div className="flex items-center justify-center gap-4 pb-1">
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Feedback anterior"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F8CBE0]/35 bg-white/12 text-[#FDF9FA] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE6E9E]"
              >
                <ChevronLeft className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Próximo feedback"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F8CBE0]/35 bg-white/12 text-[#FDF9FA] transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DE6E9E]"
              >
                <ChevronRight className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
