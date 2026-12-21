'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { CORRECTIVE_ACTION_ARTICLE_URL, PUBLIC_REPOSITORY_URL } from '@/lib/publicLinks';

const scenes = [
  ['audit', 'audit-workflow'],
  ['risks', 'risk-register'],
  ['documents', 'documents-workflow'],
  ['dashboard', 'dashboard-home'],
  ['submission', 'submission-bundle'],
];

export default function ProcessSection() {
  const t = useTranslations('landing.process');
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const [key, image] = scenes[index];
  const src = `/landing/${image}.png`;

  return (
    <section id="features" className="mx-auto grid max-w-[1232px] scroll-mt-[72px] items-center gap-10 px-6 py-16 sm:px-8 lg:grid-cols-[4fr_5fr] lg:gap-16 lg:py-24">
      <div>
        <p className="mb-3 font-semibold text-[#aa421c]">{t('label')}</p>
        <h2 className="font-serif text-[clamp(1.7rem,8.1vw,3rem)] font-bold leading-tight tracking-tight">Riscala AI for ISMS</h2>
        <p className="mt-6 leading-8">{t('intro')}</p>
        <h3 className="mt-6 text-xl font-bold">{t('question')}</h3>
        <p className="mt-3 leading-8">{t('decision')}</p>
        <div className="mt-5 flex flex-col items-start gap-3 text-sm font-semibold underline decoration-[#70988b] underline-offset-4">
          <a href={`/${locale}/guide/isms-corrective-action-example`}>{t('guide')} →</a>
          <a href={CORRECTIVE_ACTION_ARTICLE_URL} target="_blank" rel="noreferrer">{t('article')} ↗</a>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-5 text-sm font-semibold">
          <Link href={`/${locale}/dev-login`} className="rounded-full bg-[#124e43] px-5 py-3 text-white hover:bg-[#0a382f]">{t('demo')} →</Link>
          <a href={PUBLIC_REPOSITORY_URL} target="_blank" rel="noreferrer" className="hover:underline">{t('source')} ↗</a>
        </div>
        <p className="mt-4 text-sm leading-6 text-[#47665e]">{t('note')}</p>
      </div>
      <figure className="min-w-0">
        <a href={src} target="_blank" rel="noreferrer" aria-label={t('expand')} className="block cursor-zoom-in overflow-hidden rounded-xl border border-[#153e37]/20 shadow-lg">
          <Image src={src} width={1440} height={980} sizes="(min-width:1024px) 610px, 98vw" alt={t(key)} />
        </a>
        <figcaption className="mt-5 flex items-center justify-between gap-3">
          <span aria-live="polite" className="text-sm font-medium">
            <span className="mr-3 font-mono text-[#47665e]">{index + 1} / {scenes.length}</span>{t(key)}
          </span>
          <span className="flex gap-2">
            {[-1, 1].map(step => (
              <button key={step} type="button" aria-label={t(step === -1 ? 'previous' : 'next')}
                className="h-11 w-11 rounded-full border border-[#153e37]/40 hover:bg-[#e1ede2]"
                onClick={() => setIndex((current) => (current + step + scenes.length) % scenes.length)}>
                {step === -1 ? '←' : '→'}
              </button>
            ))}
          </span>
        </figcaption>
      </figure>
    </section>
  );
}
