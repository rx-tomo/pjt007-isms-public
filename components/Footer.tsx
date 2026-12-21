import Link from 'next/link';
import { publicDemoOrigin } from '@/lib/demo/contract';
import { useLocale, useTranslations } from 'next-intl';
import { PUBLIC_PRODUCT_OVERVIEW_URL, PUBLIC_REPOSITORY_ISSUES_URL, PUBLIC_REPOSITORY_URL } from '@/lib/publicLinks';

export default function Footer() {
  const t = useTranslations('landing');
  const locale = useLocale();
  const home = `/${locale}`;
  return (
    <footer className="border-t border-[#153e37]/15 bg-[#faf9f4] text-[#153e37]">
      <div className="mx-auto flex max-w-[1232px] flex-wrap justify-between gap-6 px-6 py-10 text-sm sm:px-8">
        <div>
          <Link href={home} className="font-serif text-2xl font-bold">Tom.</Link>
          <p className="mt-1">Riscala AI for ISMS</p>
        </div>
        <div className="space-y-4">
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold [&_a:hover]:underline">
            <a href={`${home}#contact`}>{t('hero.cta')}</a>
            <Link href={`${home}/guide`}>{t('nav.guide')}</Link>
            <Link href={`${home}/dev-login`}>{t('nav.demo')}</Link>
            {!publicDemoOrigin() && <Link href={`${home}/auth/login`}>{t('nav.login')}</Link>}
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[#47665e] [&_a:hover]:underline">
            <a href={PUBLIC_PRODUCT_OVERVIEW_URL} target="_blank" rel="noreferrer">{t('footer.overview')} ↗</a>
            <a href={PUBLIC_REPOSITORY_URL} target="_blank" rel="noreferrer">{t('process.source')} ↗</a>
            <a href={PUBLIC_REPOSITORY_ISSUES_URL} target="_blank" rel="noreferrer">{t('footer.issue')} ↗</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
