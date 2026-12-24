import type { GuideLocale } from './types';

export type PracticeSource = 'documents' | 'annex';
type Target = PracticeSource | 'evidence' | 'correction' | 'demo';
type Stage = 'clicked' | 'ready' | 'started';
type Journey = { source: PracticeSource; locale: GuideLocale; stage: Stage; expires: number };

// Same-tab Next.js navigation only. Never persist identifiers or pass attribution in URLs.
let journey: Journey | undefined;

// Use the existing Google tag queue and consent settings. No second tracker or config.
const googleEvent: (command: 'event', event: string, params: Record<string, string>) => void = function () {
  // Google tag commands require an Arguments object. An array is interpreted differently.
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments as unknown as Record<string, unknown>);
};

function canMeasure() {
  if (!window.dataLayer || !document.querySelector('#google-tag-manager, #google-analytics')) return false;
  const consent = window.dataLayer.findLast(item =>
    item?.[0] === 'consent' && (item[2] as { analytics_storage?: string })?.analytics_storage
  );
  return !consent || (consent[2] as { analytics_storage: string }).analytics_storage === 'granted';
}

// GTM loads the destination asynchronously. Send only to the single existing GA4 tag.
function send(event: string, fields: Record<string, string>, retries = 10) {
  try {
    if (!canMeasure()) return;
    const scripts = document.querySelectorAll<HTMLScriptElement>('script[src^="https://www.googletagmanager.com/gtag/js?"]');
    const destinations = new Set(Array.from(scripts, script => new URL(script.src).searchParams.get('id'))
      .filter((id): id is string => !!id && /^G-[A-Z0-9]+$/.test(id)));
    if (!destinations.size && retries) {
      window.setTimeout(() => send(event, fields, retries - 1), 300);
    } else if (destinations.size === 1) {
      googleEvent('event', event, { ...fields, send_to: [...destinations][0] });
    }
  } catch {
    // A blocked analytics script must never interrupt navigation.
  }
}

function report(event: string, source: PracticeSource, locale: GuideLocale, target?: Target) {
  try {
    if (!canMeasure()) return false;
    const article = source === 'annex' ? 'iso27001-annex-a-controls' : 'isms-required-documents';
    const path = event === 'guide_demo_open' ? '/audit/nonconformities'
      : event === 'guide_demo_ready' ? '/dev-login' : '/guide/' + article;
    const expected = '/' + locale + path;
    if (window.location.pathname !== expected) return false;
    send(event, {
      guide_source: source,
      guide_locale: locale,
      ...(target && { guide_target: target }),
      page_location: window.location.origin + expected,
      page_referrer: '',
      page_title: event.startsWith('guide_demo_') ? 'Riscala demo' : article,
    });
    return true;
  } catch {
    // A disabled or blocked analytics script must never interrupt navigation.
    return false;
  }
}

export function trackPractice(source: PracticeSource, locale: GuideLocale, action: 'view' | Target) {
  const sent = action === 'view'
    ? report('guide_practice_view', source, locale)
    : report('guide_practice_click', source, locale, action);
  if (action === 'view') return;
  journey = sent && action === 'demo'
    ? { source, locale, stage: 'clicked', expires: Date.now() + 5 * 60_000 }
    : undefined;
}

export function demoReady(locale: string, available: boolean) {
  if (!journey || journey.stage !== 'clicked') return;
  if (!available || journey.locale !== locale || journey.expires < Date.now() ||
      !report('guide_demo_ready', journey.source, journey.locale, 'demo')) {
    journey = undefined;
    return;
  }
  journey.stage = 'ready';
}

export function leaveDemoSelector() {
  if (journey?.stage !== 'started') journey = undefined;
}

export function demoStarted(corrective: boolean) {
  if (corrective && journey?.stage === 'ready') journey.stage = 'started';
  else journey = undefined;
}

export function demoOpened(locale: string) {
  const current = journey;
  journey = undefined;
  if (current?.stage === 'started' && current.locale === locale && current.expires >= Date.now()) {
    report('guide_demo_open', current.source, current.locale, 'demo');
  }
}
