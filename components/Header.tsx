'use client';

import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';
import LanguageSwitcher from '@/components/LanguageSwitcher';

export default function Header() {
  const t = useTranslations('landing.nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const home = `/${locale}`;
  const links = [
    ['services', '#services'], ['work', '#features'], ['guide', '/guide'], ['faq', '#faq'],
  ];

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-[#153e37]/15 bg-[#faf9f4] text-[#153e37]"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex h-[72px] max-w-[1232px] items-center justify-between gap-2 px-4 sm:px-8">
        <Link href={home} onClick={() => setOpen(false)} aria-label={t('home')} className="flex items-center gap-2">
          <span className="font-serif text-[36px] font-bold leading-none tracking-[-0.075em]">Tom<span className="text-[#ce552e]">.</span></span>
        </Link>
        <nav id="site-menu" aria-label={t('menu')} className={`${open ? 'flex' : 'hidden'} absolute inset-x-0 top-full max-h-[80vh] flex-col overflow-auto border-b border-[#153e37]/15 bg-[#faf9f4] px-6 py-3 text-sm font-semibold lg:static lg:ml-auto lg:mr-6 lg:flex lg:flex-row lg:gap-6 lg:border-0 lg:p-0`}>
          {links.map(([key, path]) => (
            <a key={key} href={home + path} onClick={() => setOpen(false)} className="px-1 py-3 hover:underline hover:underline-offset-4">{t(key)}</a>
          ))}
          <Link href={`${home}/dev-login`} onClick={() => setOpen(false)} className="py-3 lg:hidden">{t('demo')}</Link>
        </nav>
        <div className="flex items-center gap-1 sm:gap-4">
          <LanguageSwitcher compact />
          <a href={`${home}#contact`} onClick={() => setOpen(false)} className="rounded-full bg-[#124e43] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0a382f] sm:px-5">
            {t('contact')} <span aria-hidden="true">↘</span>
          </a>
          <button ref={toggle} onClick={() => setOpen(!open)} aria-label={t('menu')} aria-expanded={open} aria-controls="site-menu" className="p-2 lg:hidden">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={open ? 'M4 4L20 20M4 20L20 4' : 'M2 6H22M2 12H22M2 18H22'} />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
