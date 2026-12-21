import { useTranslations } from 'next-intl';

export default function FAQSection() {
  const t = useTranslations('landing.faq');
  return (
    <section id="faq" className="scroll-mt-[72px] border-t border-[#153e37]/15 bg-white">
      <div className="mx-auto grid max-w-[1232px] gap-6 px-6 py-14 sm:px-8 md:grid-cols-[1fr_2fr] lg:py-20">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('title')}</h2>
        <div className="border-t border-[#153e37]/25">
          {['first', 'fees', 'scope'].map((key) => (
            <details key={key} className="group border-b border-[#153e37]/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-semibold hover:text-[#a73d1a] [&::-webkit-details-marker]:hidden">
                {t(`${key}.question`)}
                <span aria-hidden="true" className="text-2xl font-normal group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-6 leading-8 text-[#405c54]">{t(`${key}.answer`)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
