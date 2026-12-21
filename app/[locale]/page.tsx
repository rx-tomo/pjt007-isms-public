import { generateMetadata as generatePageMetadata } from './metadata';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import ProcessSection from '@/components/ProcessSection';
import FAQSection from '@/components/FAQSection';
import CTASection from '@/components/CTASection';
import { useTranslations } from 'next-intl';
import { TOM_PROFILE_URL } from '@/lib/publicLinks';
import Footer from '@/components/Footer';

export const generateMetadata = generatePageMetadata;

export default function HomePage() {
  const t = useTranslations('landing.contact');
  return (
    <div className="min-h-screen bg-app">
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <ProcessSection />
        <FAQSection />
        <CTASection />
        <section id="contact" className="scroll-mt-16 bg-surface px-6 py-14">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-2xl font-bold text-text-primary">{t('title')}</h2>
            <p className="mt-4 leading-8 text-text-secondary">{t('body')}</p>
            <a href={TOM_PROFILE_URL} target="_blank" rel="noreferrer" className="mt-5 inline-block font-semibold text-accent underline underline-offset-4">
              {t('profile')} (@Igniter1005) ↗
            </a>
            <p className="mt-4 text-sm leading-6 text-text-secondary">{t('note')}</p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}