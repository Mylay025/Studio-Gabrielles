import { ChevronRight } from 'lucide-react';
import { siteConfig, type HighlightLinkItem } from '../config/siteConfig';
import { HighlightIcon } from './BrandIcons';
import { SafeImage } from './SafeImage';

interface HeroHeaderProps {
  onUnavailableClick: (message: string) => void;
}

export function HeroHeader({ onUnavailableClick }: HeroHeaderProps) {
  const { profile, contact, highlights } = siteConfig;

  const handleLinkClick = (
    item: HighlightLinkItem,
    event: React.MouseEvent<HTMLAnchorElement>,
  ) => {
    if (!item.href) {
      event.preventDefault();
      onUnavailableClick(
        item.unavailableMessage ?? 'Este link estará disponível em breve.',
      );
    }
  };

  return (
    <header className="relative flex flex-col items-center pt-10 pb-8 text-center">
      {/* Glow rosa atrás da foto */}
      <div
        className="pointer-events-none absolute -top-12 left-1/2 h-[340px] w-[340px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(214,87,141,0.22)_0%,rgba(214,87,141,0.06)_48%,rgba(253,249,250,0)_74%)] opacity-70 blur-3xl"
        aria-hidden="true"
      />

      {/* Foto circular da profissional */}
      <div className="gold-ring-halo relative z-10 rounded-full p-[3px] shadow-[0_14px_34px_-10px_rgba(158,41,92,0.34)]">
        <div className="h-[156px] w-[156px] overflow-hidden rounded-full border-[3px] border-[#FDF9FA] bg-[#F5E6EA] sm:h-[168px] sm:w-[168px]">
          {profile.photoUrl ? (
            <SafeImage
              src={profile.photoUrl}
              alt={profile.photoAlt}
              loading="eager"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover object-[50%_0%]"
              fallbackLabel={profile.name}
            />
          ) : null}
        </div>
      </div>

      {/* Nome principal */}
      <h1 className="gold-text-gradient relative z-10 mt-5 font-serif text-[36px] font-medium leading-[1.08] tracking-[0.04em] text-balance">
        {profile.name}
      </h1>

      {/* Subtítulo */}
      <p className="relative z-10 mt-2.5 max-w-[300px] text-[14px] font-normal leading-[1.55] tracking-[0.02em] text-[#4E4247]">
        {profile.subtitle}
      </p>

      {/* Card principal rosa de agendamento */}
      <a
        href={contact.primaryWhatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${contact.primaryCtaTitle} — ${contact.primaryCtaSubtitle}`}
        className="gold-card relative z-10 mt-6 flex min-h-[76px] w-full items-center justify-between gap-4 rounded-[20px] px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AD3468] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#161214]/15 bg-[#161214]/10 text-[#161214]">
            <HighlightIcon name="calendar" className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <span className="block truncate text-[16px] font-semibold leading-tight text-[#161214]">
              {contact.primaryCtaTitle}
            </span>
            <span className="mt-0.5 block truncate text-[12.5px] font-medium text-[#3A1F2C]">
              {contact.primaryCtaSubtitle}
            </span>
          </div>
        </div>
        <ChevronRight
          className="h-5 w-5 shrink-0 text-[#161214]"
          strokeWidth={1.9}
          aria-hidden="true"
        />
      </a>

      {/* 5 cards brancos verticais */}
      <nav
        aria-label="Atalhos principais"
        className="relative z-10 mt-3.5 flex w-full flex-col gap-3"
      >
        {highlights.map((item) => {
          const isExternal = Boolean(item.external);

          return (
            <a
              key={item.id}
              href={item.href ?? '#'}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              onClick={(event) => handleLinkClick(item, event)}
              aria-label={
                isExternal ? `${item.title} — ${item.description} (nova aba)` : item.title
              }
              className="dark-surface-card group flex min-h-[70px] w-full items-center justify-between gap-3 rounded-[18px] px-4 py-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#D6578D]/26 bg-[#D6578D]/10 text-[#9E295C]">
                  <HighlightIcon name={item.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-[15px] font-semibold leading-snug text-[#161214]">
                    {item.title}
                  </span>
                  <span className="block truncate text-[12.5px] leading-snug text-[#5E4F56]">
                    {item.description}
                  </span>
                </div>
              </div>
              <ChevronRight
                className="h-4 w-4 shrink-0 text-[#AD3468] transition-transform duration-150 group-hover:translate-x-0.5"
                strokeWidth={1.9}
                aria-hidden="true"
              />
            </a>
          );
        })}
      </nav>
    </header>
  );
}
