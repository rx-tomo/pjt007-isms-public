import Link from 'next/link';
import { useTranslations } from 'next-intl';
import type { GuideLocale } from '@/lib/guides/types';

export default function GuideNextSteps({ locale }: { locale: GuideLocale }) {
  const t = useTranslations('landing');
  return (
    <section className="mt-14 rounded-2xl bg-[#123f36] p-7 text-white sm:p-10">
      <h2 className="text-2xl font-bold">{t('guide.title')}</h2>
      <p className="mt-3 max-w-2xl leading-7 text-[#e1ede2]">{t('guide.body')}</p>
      <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-semibold">
        <a href={`/${locale}#contact`} className="rounded-full bg-white px-5 py-3 text-[#123f36] hover:bg-[#fbe2ca]">{t('hero.cta')} →</a>
        <a href={`/${locale}#features`} className="underline underline-offset-4">{t('hero.work')}</a>
        <Link href={`/${locale}/research`} className="underline underline-offset-4">{t('cta.research')}</Link>
      </div>
    </section>
  );
}
