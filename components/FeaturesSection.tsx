import { useTranslations } from 'next-intl';

const topics = [
  { key: 'security', icon: 'M16 2L28 7V15Q28 24 16 30Q4 24 4 15V7ZM10 15L14 19L22 11' },
  { key: 'ai', icon: 'M10 9L3 16L10 23M22 9L29 16L22 23M19 5L13 27' },
  { key: 'systems', icon: 'M2 3H13V12H2ZM19 20H30V29H19ZM8 12V25H19M15 21L19 25L15 29M13 7H25V16' },
];

export default function FeaturesSection() {
  const t = useTranslations('landing.features');
  return (
    <section id="services" className="scroll-mt-[72px] border-y border-[#153e37]/15 bg-white">
      <div className="mx-auto max-w-[1232px] px-6 py-14 sm:px-8 lg:py-20">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('title')}</h2>
        <div className="mt-9 grid gap-9 md:grid-cols-3 md:gap-7 lg:gap-12">
          {topics.map(({ key, icon }) => (
            <div key={key} className="border-t border-[#153e37]/25 pt-6">
              <svg width="36" height="36" viewBox="0 0 32 32" stroke="#be4c24" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" fill="none" aria-hidden="true"><path d={icon} /></svg>
              <h3 className="mt-4 text-xl font-bold">{t(`${key}.title`)}</h3>
              <p className="mt-3 leading-7 text-[#405c54]">{t(`${key}.body`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
