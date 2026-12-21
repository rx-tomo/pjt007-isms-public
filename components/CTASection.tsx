import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { TOM_PROFILE_URL } from '@/lib/publicLinks';

export default function CTASection() {
  const locale = useLocale();
  const t = useTranslations('landing.cta');
  return (
    <section id="contact" className="scroll-mt-[72px] bg-[#123f36] text-white">
      <div className="mx-auto grid max-w-[1232px] gap-10 px-6 py-16 sm:px-8 md:grid-cols-2 lg:gap-20 lg:py-20">
        <div>
          <h2 className="text-3xl font-bold leading-snug">{t('title')}</h2>
          <p className="mt-5 max-w-lg leading-8 text-[#e1ede2]">{t('steps')}</p>
          <a href={TOM_PROFILE_URL} target="_blank" rel="noreferrer" className="mt-6 inline-block rounded-full bg-[#faf9f4] px-6 py-4 font-bold text-[#123f36] hover:bg-[#fbe2ca]">
            {t('profile')} ↗
          </a>
        </div>
        <div className="self-center">
          <h3 className="text-sm font-semibold text-[#ffd2ae]">{t('exampleLabel')}</h3>
          <blockquote className="my-4 border-l-2 border-[#ffaf77] pl-5 text-lg leading-8">{t('example')}</blockquote>
          <p className="text-sm leading-6 text-[#e1ede2]">{t('privacy')}</p>
          <Link href={`/${locale}/research`} className="mt-5 inline-block text-sm underline underline-offset-4">{t('research')} →</Link>
        </div>
      </div>
    </section>
  );
}
