export type SocialPlatformKey =
  | 'instagram'
  | 'facebook'
  | 'youtube'
  | 'tiktok'
  | 'linkedin'
  | 'twitter'
  | 'threads'
  | 'pinterest'
  | 'telegram'
  | 'whatsapp'
  | 'website';

export interface SocialLinkItem {
  id: string;
  platform: SocialPlatformKey;
  label: string;
  url: string;
  enabled: boolean;
}

export interface SocialLinksConfig {
  showInHeader: boolean;
  showInFooter: boolean;
  items: SocialLinkItem[];
}

export interface SocialPlatformOption {
  value: SocialPlatformKey;
  label: string;
  iconClass: string;
  placeholder: string;
  color: string;
}

export const SOCIAL_PLATFORM_OPTIONS: SocialPlatformOption[] = [
  {
    value: 'instagram',
    label: 'Instagram',
    iconClass: 'ri-instagram-line',
    placeholder: 'https://instagram.com/halobangun',
    color: '#e1306c',
  },
  {
    value: 'facebook',
    label: 'Facebook',
    iconClass: 'ri-facebook-fill',
    placeholder: 'https://facebook.com/halobangun',
    color: '#1877f2',
  },
  {
    value: 'youtube',
    label: 'YouTube',
    iconClass: 'ri-youtube-fill',
    placeholder: 'https://youtube.com/@halobangun',
    color: '#ef4444',
  },
  {
    value: 'tiktok',
    label: 'TikTok',
    iconClass: 'ri-tiktok-fill',
    placeholder: 'https://tiktok.com/@halobangun',
    color: '#0f172a',
  },
  {
    value: 'linkedin',
    label: 'LinkedIn',
    iconClass: 'ri-linkedin-fill',
    placeholder: 'https://linkedin.com/company/halobangun',
    color: '#0a66c2',
  },
  {
    value: 'twitter',
    label: 'X (Twitter)',
    iconClass: 'ri-twitter-x-fill',
    placeholder: 'https://x.com/halobangun',
    color: '#15161c',
  },
  {
    value: 'threads',
    label: 'Threads',
    iconClass: 'ri-threads-line',
    placeholder: 'https://threads.net/@halobangun',
    color: '#18181b',
  },
  {
    value: 'pinterest',
    label: 'Pinterest',
    iconClass: 'ri-pinterest-fill',
    placeholder: 'https://pinterest.com/halobangun',
    color: '#e60023',
  },
  {
    value: 'telegram',
    label: 'Telegram',
    iconClass: 'ri-telegram-fill',
    placeholder: 'https://t.me/halobangun',
    color: '#0088cc',
  },
  {
    value: 'whatsapp',
    label: 'WhatsApp',
    iconClass: 'ri-whatsapp-fill',
    placeholder: 'https://wa.me/6282135450404',
    color: '#16a34a',
  },
  {
    value: 'website',
    label: 'Website / Lainnya',
    iconClass: 'ri-global-line',
    placeholder: 'https://halobangun.id',
    color: '#2563eb',
  },
];

export const DEFAULT_SOCIALS_CONFIG: SocialLinksConfig = {
  showInHeader: true,
  showInFooter: true,
  items: [
    { id: 'soc-instagram', platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/halobangun', enabled: true },
    { id: 'soc-facebook', platform: 'facebook', label: 'Facebook', url: 'https://facebook.com/halobangun', enabled: true },
    { id: 'soc-youtube', platform: 'youtube', label: 'YouTube', url: 'https://youtube.com/@halobangun', enabled: true },
    { id: 'soc-tiktok', platform: 'tiktok', label: 'TikTok', url: '', enabled: true },
    { id: 'soc-linkedin', platform: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/company/halobangun', enabled: true },
    { id: 'soc-twitter', platform: 'twitter', label: 'X (Twitter)', url: '', enabled: true },
    { id: 'soc-threads', platform: 'threads', label: 'Threads', url: '', enabled: true },
    { id: 'soc-pinterest', platform: 'pinterest', label: 'Pinterest', url: '', enabled: true },
    { id: 'soc-telegram', platform: 'telegram', label: 'Telegram', url: '', enabled: true },
    { id: 'soc-whatsapp', platform: 'whatsapp', label: 'WhatsApp', url: '', enabled: true },
    { id: 'soc-website', platform: 'website', label: 'Website / Lainnya', url: '', enabled: true },
  ],
};

export function getPlatformMeta(platform: string): SocialPlatformOption {
  return (
    SOCIAL_PLATFORM_OPTIONS.find((opt) => opt.value === platform) ||
    SOCIAL_PLATFORM_OPTIONS[SOCIAL_PLATFORM_OPTIONS.length - 1]
  );
}

export function normalizeSocialUrl(url?: string): string {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export function normalizeSocialsConfig(
  socialsData?: any,
  legacyFooterSocials?: Record<string, any> | null,
  options?: { includeAllPlatforms?: boolean }
): SocialLinksConfig {
  let baseConfig: SocialLinksConfig;

  if (socialsData && Array.isArray(socialsData.items)) {
    baseConfig = {
      showInHeader: socialsData.showInHeader !== false,
      showInFooter: socialsData.showInFooter !== false,
      items: socialsData.items.map((item: any, idx: number) => {
        const meta = getPlatformMeta(item.platform);
        return {
          id: item.id || `soc-${item.platform || 'custom'}-${idx}`,
          platform: meta.value,
          label: item.label || meta.label,
          url: typeof item.url === 'string' ? item.url : '',
          enabled: item.enabled !== false,
        };
      }),
    };
  } else {
    const sourceObj =
      (socialsData && typeof socialsData === 'object' && !Array.isArray(socialsData) ? socialsData : null) ||
      legacyFooterSocials;

    if (sourceObj && typeof sourceObj === 'object') {
      const items: SocialLinkItem[] = SOCIAL_PLATFORM_OPTIONS.filter(
        (opt) => typeof sourceObj[opt.value] === 'string'
      ).map((opt) => ({
        id: `soc-${opt.value}`,
        platform: opt.value,
        label: opt.label,
        url: String(sourceObj[opt.value] || '').trim(),
        enabled: true,
      }));

      baseConfig = {
        showInHeader: sourceObj.showInHeader !== false,
        showInFooter: sourceObj.showInFooter !== false,
        items,
      };
    } else {
      baseConfig = {
        ...DEFAULT_SOCIALS_CONFIG,
        items: DEFAULT_SOCIALS_CONFIG.items.map((item) => ({ ...item })),
      };
    }
  }

  if (options?.includeAllPlatforms) {
    const existingPlatforms = new Set(baseConfig.items.map((i) => i.platform));
    const missingItems: SocialLinkItem[] = SOCIAL_PLATFORM_OPTIONS.filter(
      (opt) => !existingPlatforms.has(opt.value)
    ).map((opt) => ({
      id: `soc-${opt.value}`,
      platform: opt.value,
      label: opt.label,
      url: '',
      enabled: true,
    }));
    return {
      ...baseConfig,
      items: [...baseConfig.items, ...missingItems],
    };
  }

  return baseConfig;
}

export function getActiveSocialLinks(
  socialsData?: any,
  legacyFooterSocials?: Record<string, any> | null
) {
  const config = normalizeSocialsConfig(socialsData, legacyFooterSocials);
  return {
    showInHeader: config.showInHeader,
    showInFooter: config.showInFooter,
    items: config.items
      .filter((item) => item.enabled && Boolean(normalizeSocialUrl(item.url)))
      .map((item) => ({
        ...item,
        url: normalizeSocialUrl(item.url),
        iconClass: getPlatformMeta(item.platform).iconClass,
      })),
  };
}
