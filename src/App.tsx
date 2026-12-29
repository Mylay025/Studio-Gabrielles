import { useCallback, useEffect, useRef, useState } from 'react';
import { FeedbacksSection } from './components/FeedbacksSection';
import { FloatingContactButton } from './components/FloatingContactButton';
import { HeroHeader } from './components/HeroHeader';
import { ImportantNoticesSection } from './components/ImportantNoticesSection';
import { ProductionsSection } from './components/ProductionsSection';
import { ServicesSection } from './components/ServicesSection';
import { Toast } from './components/Toast';
import { siteConfig } from './config/siteConfig';

function SectionDivider() {
  return (
    <div
      className="h-px w-full bg-gradient-to-r from-transparent via-[#D6578D]/28 to-transparent"
      aria-hidden="true"
    />
  );
}

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      timerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#FDF9FA] text-[#161214]">
      {/* Duas luzes radiais fixas no fundo */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(214,87,141,0.14)_0%,rgba(214,87,141,0.04)_36%,rgba(253,249,250,0)_64%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_50%_92%,rgba(214,87,141,0.10)_0%,rgba(253,249,250,0)_54%)]"
        aria-hidden="true"
      />

      {/* Coluna vertical centralizada */}
      <div className="relative z-10 mx-auto w-full max-w-[440px] px-5 pb-12">
        <HeroHeader onUnavailableClick={showToast} />

        <main>
          <SectionDivider />
          <FeedbacksSection />

          <SectionDivider />
          <ServicesSection />

          <SectionDivider />
          <ProductionsSection />

          <SectionDivider />
          <ImportantNoticesSection />
        </main>

        <SectionDivider />

        {/* Rodapé minimalista */}
        <footer className="flex flex-col items-center gap-1.5 pt-7 pb-6 text-center">
          <p className="gold-text-gradient font-serif text-[20px] font-medium tracking-[0.06em]">
            {siteConfig.profile.name}
          </p>
          <p className="text-[11.5px] tracking-[0.02em] tabular-nums text-[#6B5B62]">
            © {currentYear} {siteConfig.profile.copyrightOwner}. Todos os direitos reservados.
          </p>
        </footer>
      </div>

      <FloatingContactButton />
      <Toast message={toastMessage} />
    </div>
  );
}
