export interface IconProviderConfig {
  /** Префикс используемый в классе конкретной иконки (например mdi, fa и т.п.) */
  prefix: string;
  /** Базовый класс шрифта/набора */
  baseClass: string;
  /** Ссылка на css webfont */
  styleHref?: string;
  /** URL на документацию провайдера */
  docs?: string;
  /** Дополнительные CSS классы (если нужно) */
  extraClasses?: string[];
}

const providers: Record<string, IconProviderConfig> = {
  mdi: {
    prefix: 'mdi',
    baseClass: 'mdi',
    styleHref: 'https://cdn.jsdelivr.net/npm/@mdi/font@7.x/css/materialdesignicons.min.css',
    docs: 'https://pictogrammers.com/library/mdi/',
  },
};

const LOADED_PROVIDERS = new Set<string>();

export function ensureProviderStyles(name: string) {
  const cfg = providers[name];
  if (!cfg || !cfg.styleHref) return;
  if (typeof document === 'undefined') return;
  if (LOADED_PROVIDERS.has(name)) return;

  const existing = document.querySelector(`link[data-app-icon-provider="${name}"]`);
  if (existing) {
    LOADED_PROVIDERS.add(name);
    return;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = cfg.styleHref;
  link.setAttribute('data-app-icon-provider', name);
  document.head.appendChild(link);
  LOADED_PROVIDERS.add(name);
}

const fallback: IconProviderConfig = providers.mdi;

export function getIconProviderConfig(name?: string): IconProviderConfig {
  if (!name) return fallback;
  return providers[name] || fallback;
}