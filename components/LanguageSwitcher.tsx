'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter, usePathname } from '@/i18n/routing';
import { useState, useRef, useEffect } from 'react';

export default function LanguageSwitcher({ compact = false }: { compact?: boolean } = {}) {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const languages = [
    { code: 'ja', name: t('common.japanese'), flag: '🇯🇵' },
    { code: 'en', name: t('common.english'), flag: '🇺🇸' },
    { code: 'zh', name: t('common.chinese'), flag: '🇨🇳' },
  ];

  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0];

  const handleLanguageChange = (newLocale: string) => {
    const goHome = isLoggedIn && (newLocale === locale || pathname === '/');
    if (compact) {
      // Load the localized document with its theme script and guide structured data.
      const path = goHome ? '/home' : pathname === '/' ? '' : pathname;
      window.location.replace(`/${newLocale}${path}${goHome ? '' : window.location.hash}`);
    } else {
      router.replace(goHome ? '/home' : pathname, { locale: newLocale });
    }
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function checkAuth() {
      try {
        const { authClient } = await import('@/lib/auth/auth-client');
        const session = await authClient.getSession();
        if (!cancelled) setIsLoggedIn(!!session?.data?.user);
      } catch {
        // Ignore errors — default to logged out
      }
    }

    checkAuth();

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative shrink-0" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={compact ? currentLanguage.name : undefined}
        className={compact ? 'flex items-center gap-1 px-2 py-3 text-sm font-semibold uppercase' : 'flex items-center gap-2 px-4 py-2 text-sm font-medium text-text-secondary bg-surface border border-border rounded-lg hover:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors whitespace-nowrap'}
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {compact ? locale : (
          <>
            <span className="text-lg shrink-0">{currentLanguage.flag}</span>
            <span className="whitespace-nowrap">{currentLanguage.name}</span>
          </>
        )}
        <svg
          className={`w-4 h-4 ml-1 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className={`absolute ${compact ? 'left-1/2 -translate-x-1/2' : 'right-0'} mt-2 w-48 bg-surface border border-border rounded-lg shadow-lg z-50`}>
          <div className="py-1">
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageChange(language.code)}
                className={`flex items-center gap-3 w-full px-4 py-2 text-sm text-left hover:bg-surface-elevated transition-colors ${
                  locale === language.code ? 'bg-primary-50 text-primary-700' : 'text-text-secondary'
                }`}
              >
                <span className="text-lg">{language.flag}</span>
                <span>{language.name}</span>
                {locale === language.code && (
                  <svg className="w-4 h-4 ml-auto text-primary-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
