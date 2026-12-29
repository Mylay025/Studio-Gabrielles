import { useState } from 'react';
import { Clock } from 'lucide-react';
import {
  buildWhatsAppUrl,
  siteConfig,
  type ServiceCategoryKey,
  type ServiceItem,
} from '../config/siteConfig';
import { ServiceIcon } from './BrandIcons';

function ServiceCard({ item, footerCtaLabel }: { item: ServiceItem; footerCtaLabel: string }) {
  const href = buildWhatsAppUrl(item.whatsappMessage);
  const priceText = item.pricePrefix ? `${item.pricePrefix} ${item.priceLabel}` : item.priceLabel;
  const ariaLabel = item.duration
    ? `${item.name}, ${priceText}, duração média ${item.duration}, ${footerCtaLabel}`
    : `${item.name}, ${priceText}, ${footerCtaLabel}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className="dark-surface-card group flex h-full min-h-[164px] w-full flex-col items-center justify-between rounded-[16px] px-2 py-3 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA]"
    >
      {/* 1. Caixa do ícone */}
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border border-[#D6578D]/26 bg-[#D6578D]/10 text-[#9E295C] transition-transform duration-150 group-hover:-translate-y-0.5">
        <ServiceIcon name={item.icon} className="h-4 w-4" />
      </span>

      {/* 2. Nome do serviço */}
      <span className="mt-2.5 flex flex-1 items-center justify-center text-center text-[11.5px] font-medium leading-[1.3] text-[#161214] text-balance">
        {item.name}
      </span>

      {/* 3. Divisória curta */}
      <span className="my-2 h-px w-7 bg-[#D6578D]/28" aria-hidden="true" />

      {/* 4. Valor / consulta */}
      <div className="flex flex-col items-center">
        {item.pricePrefix ? (
          <span className="text-[10px] leading-tight text-[#63545A]">{item.pricePrefix}</span>
        ) : null}
        <span className="whitespace-nowrap text-[13px] font-semibold leading-tight tabular-nums text-[#9E295C]">
          {item.priceLabel}
        </span>

        {/* 5. Duração média opcional */}
        {item.duration ? (
          <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] tabular-nums text-[#63545A]">
            <Clock className="h-[10px] w-[10px] text-[#AD3468]" strokeWidth={1.9} aria-hidden="true" />
            <span>{item.duration}</span>
          </span>
        ) : null}
      </div>

      {/* 6. Rodapé do card */}
      <span className="mt-2.5 w-full border-t border-[#D6578D]/18 pt-1.5 text-center text-[9.5px] font-medium leading-[1.2] text-[#9E295C]/85 text-balance">
        {footerCtaLabel}
      </span>
    </a>
  );
}

export function ServicesSection() {
  const { servicesSection } = siteConfig;
  const [activeTab, setActiveTab] = useState<ServiceCategoryKey>('Todos');

  const visibleGroups =
    activeTab === 'Todos'
      ? servicesSection.groups
      : servicesSection.groups.filter((group) => group.category === activeTab);

  return (
    <section id="servicos" className="scroll-mt-6 pt-8 pb-7" aria-labelledby="servicos-heading">
      {/* Título centralizado */}
      <h2 id="servicos-heading" className="mb-5 text-center leading-none">
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#161214]">
          {servicesSection.titlePrefix}
        </span>
        <span className="gold-text-gradient font-serif text-[30px] font-medium italic tracking-[0.02em]">
          {servicesSection.titleAccent}
        </span>
      </h2>

      {/* Abas de filtro horizontais */}
      <div
        role="tablist"
        aria-label="Filtrar serviços por categoria"
        className="no-scrollbar -mx-5 mb-6 flex items-center gap-1.5 overflow-x-auto px-5 pb-1"
      >
        {servicesSection.filterTabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTab(tab)}
              className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-full px-3.5 text-[12px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6578D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FDF9FA] ${
                isActive
                  ? 'gold-button font-semibold text-white'
                  : 'dark-surface-card font-medium text-[#4E4247] hover:text-[#161214]'
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Blocos por categoria */}
      <div className="flex flex-col gap-7">
        {visibleGroups.map((group) => {
          const isMultipleOfThree = group.items.length % 3 === 0;
          const countLabel =
            group.items.length === 1
              ? '1 opção'
              : `${group.items.length} opções`;

          return (
            <div key={group.category}>
              <div className="mb-3.5 flex items-center gap-3">
                <h3 className="gold-text-gradient shrink-0 font-serif text-[22px] font-medium italic leading-none">
                  {group.category}
                </h3>
                <span className="h-px flex-1 bg-[#D6578D]/24" aria-hidden="true" />
                <span className="shrink-0 text-[11px] tabular-nums text-[#6B5B62]">
                  {countLabel}
                </span>
              </div>

              {isMultipleOfThree ? (
                <div className="grid grid-cols-3 items-stretch gap-2.5">
                  {group.items.map((item) => (
                    <ServiceCard
                      key={item.id}
                      item={item}
                      footerCtaLabel={servicesSection.footerCtaLabel}
                    />
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap items-stretch justify-center gap-2.5">
                  {group.items.map((item) => (
                    <div key={item.id} className="flex w-[calc((100%-1.25rem)/3)]">
                      <ServiceCard
                        item={item}
                        footerCtaLabel={servicesSection.footerCtaLabel}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
