export const COOKIE_CONSENT_STORAGE_KEY = 'vl_cookie_consent';

export interface CookieConsentPreferences {
  essential: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
  version: string;
}

type OptionalConsentHooks = {
  onAnalyticsEnabled?: (consent: CookieConsentPreferences) => void;
  onMarketingEnabled?: (consent: CookieConsentPreferences) => void;
};

declare global {
  interface Window {
    __vlCookieConsent?: CookieConsentPreferences;
    __vlConsentHooks?: OptionalConsentHooks;
  }
}

export function loadCookieConsent(): CookieConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CookieConsentPreferences>;
    if (
      typeof parsed.analytics !== 'boolean' ||
      typeof parsed.marketing !== 'boolean' ||
      typeof parsed.updatedAt !== 'string'
    ) {
      return null;
    }
    return {
      essential: true,
      analytics: parsed.analytics,
      marketing: parsed.marketing,
      updatedAt: parsed.updatedAt,
      version: parsed.version || '1.0',
    };
  } catch {
    return null;
  }
}

/**
 * Gancho preparado para carregamento condicional de scripts opcionais (ex.: Google Analytics / Meta Pixel).
 * Nenhum script analítico ou de marketing é carregado sem consentimento explícito salvo pelo titular.
 */
export function applyOptionalConsentScripts(consent: CookieConsentPreferences): void {
  if (typeof window === 'undefined') return;

  window.__vlCookieConsent = consent;

  if (consent.analytics && typeof window.__vlConsentHooks?.onAnalyticsEnabled === 'function') {
    window.__vlConsentHooks.onAnalyticsEnabled(consent);
  }

  if (consent.marketing && typeof window.__vlConsentHooks?.onMarketingEnabled === 'function') {
    window.__vlConsentHooks.onMarketingEnabled(consent);
  }

  window.dispatchEvent(
    new CustomEvent<CookieConsentPreferences>('vl:cookie-consent-updated', {
      detail: consent,
    })
  );
}

export function saveCookieConsent(choices: {
  analytics: boolean;
  marketing: boolean;
}): CookieConsentPreferences {
  const payload: CookieConsentPreferences = {
    essential: true,
    analytics: Boolean(choices.analytics),
    marketing: Boolean(choices.marketing),
    updatedAt: new Date().toISOString(),
    version: '1.0',
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Fallback silencioso caso o navegador bloqueie storage em modo restrito
    }
    applyOptionalConsentScripts(payload);
  }

  return payload;
}
