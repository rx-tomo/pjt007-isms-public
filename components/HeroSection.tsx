import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { TOM_PROFILE_URL } from '@/lib/publicLinks';

export default function HeroSection() {
  const t = useTranslations('landing.hero');
  return (
    <section className="mx-auto grid max-w-[1232px] items-center gap-6 px-6 pb-10 pt-12 sm:px-8 md:grid-cols-[1.1fr_1fr] md:gap-2 md:py-16 lg:py-20">
      <div>
        <a className="inline-flex items-center gap-3 text-sm font-semibold hover:underline" href={TOM_PROFILE_URL} target="_blank" rel="noreferrer">
          <span className="h-[2px] w-9 bg-[#ce552e]" aria-hidden="true" />
          Tom <span className="font-normal text-[#47665e]">@Igniter1005</span>
        </a>
        <h1 className="mt-5 text-[clamp(1.75rem,8.6vw,3.8rem)] font-bold leading-[1.32] tracking-[-0.045em] [text-wrap:balance] md:text-[clamp(2rem,4.55vw,3.65rem)]">
          {t('title')}<br />{t('titleHighlight')}
        </h1>
        <p className="mt-6 max-w-[32em] text-base leading-[1.95] text-[#38574e] lg:text-lg lg:leading-[1.95]">{t('description')}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm font-bold sm:text-base">
          <a href="#contact" className="inline-flex items-center gap-4 rounded-full bg-[#124e43] px-6 py-4 text-white transition-colors hover:bg-[#0a382f]">
            {t('cta')} <span aria-hidden="true">→</span>
          </a>
          <a href="#features" className="border-b border-current py-1 hover:text-[#a73d1a]">{t('work')} <span aria-hidden="true">↓</span></a>
        </div>
      </div>
      <Image src="/landing/workbench.svg" width={620} height={492} priority unoptimized alt="" className="mx-auto w-full max-w-[440px] md:max-w-none" />
    </section>
  );
}
