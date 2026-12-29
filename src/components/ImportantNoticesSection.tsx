import { siteConfig } from '../config/siteConfig';

export function ImportantNoticesSection() {
  const { noticesSection } = siteConfig;

  return (
    <section
      id="avisos-importantes"
      className="scroll-mt-6 pt-7 pb-9"
      aria-labelledby="avisos-heading"
    >
      <h2 id="avisos-heading" className="mb-5 text-center leading-none">
        <span className="font-sans text-[18px] font-light tracking-[0.04em] text-[#161214]">
          {noticesSection.titlePrefix}
        </span>
        <span className="gold-text-gradient font-serif text-[30px] font-medium italic tracking-[0.02em]">
          {noticesSection.titleAccent}
        </span>
      </h2>

      <div className="rounded-[22px] border border-[#D6578D]/24 bg-white px-5 py-2 shadow-[0_10px_28px_-14px_rgba(124,29,70,0.16)]">
        <dl className="divide-y divide-[#D6578D]/16">
          {noticesSection.items.map((item) => (
            <div key={item.number} className="py-4">
              <dt className="flex items-baseline gap-2">
                <span className="w-5 shrink-0 text-[11px] font-semibold tabular-nums text-[#BC3F75]">
                  {item.number}
                </span>
                <span className="text-[14px] font-semibold text-[#9E295C]">
                  {item.title}
                </span>
              </dt>
              <dd className="mt-1.5 pl-6 text-[13px] leading-[1.6] tabular-nums text-[#463A3F]">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
