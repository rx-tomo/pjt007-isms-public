'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import type { GuideLocale } from '@/lib/guides/types';
import { trackPractice, type PracticeSource } from '@/lib/guides/practiceEvents';

export default function GuidePractice({ locale, source, demo }: {
  locale: GuideLocale;
  source: PracticeSource;
  demo: boolean;
}) {
  const t = useTranslations('guide.practice');
  const section = useRef<HTMLElement>(null);
  const docs = '/' + locale + '/guide/isms-required-documents';
  const steps = [
    { key: source, href: source === 'annex' ? '/' + locale + '/guide/isms-statement-of-applicability#examples' : '#document-control' },
    { key: 'evidence', href: (source === 'annex' ? docs : '') + '#templates-and-audit' },
    { key: 'correction', href: '/' + locale + '/guide/isms-corrective-action-example#cause' },
  ] as const;

  useEffect(() => {
    if (!section.current || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.25) return;
      observer.disconnect();
      trackPractice(source, locale, 'view');
    }, { threshold: 0.25 });
    observer.observe(section.current);
    return () => observer.disconnect();
  }, [source, locale]);

  return (
    <section ref={section} aria-labelledby="guide-practice" className="mt-7 rounded-2xl border border-border bg-surface-elevated p-5 sm:p-6">
      <h2 id="guide-practice" className="text-lg font-bold text-text-primary">
        {t(source === 'annex' ? 'annexTitle' : 'documentsTitle')}
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 leading-7 text-text-secondary marker:font-semibold marker:text-accent">
        {steps.map(({ key, href }) => (
          <li key={key}>
            {t.rich(key, {
              example: label => (
                <Link href={href} onClick={() => trackPractice(source, locale, key)} className="text-accent underline underline-offset-4 hover:text-primary-700">
                  {label}
                </Link>
              ),
            })}
          </li>
        ))}
      </ol>
      {demo && (
        <div className="mt-4 border-t border-border pt-4">
          <Link href={'/' + locale + '/dev-login'} prefetch={false} onNavigate={() => trackPractice(source, locale, 'demo')}
            aria-describedby="guide-demo-note" className="inline-flex rounded-lg bg-accent px-5 py-3 font-medium text-accent-foreground hover:bg-primary-700">
            {t('demo')}
          </Link>
          <p id="guide-demo-note" className="mt-3 text-sm leading-6 text-text-secondary">{t('notice')}</p>
        </div>
      )}
    </section>
  );
}
