import { getEntry } from 'astro:content';

export interface SiteConfig {
  siteName: string;
  domain: string;
  tagline: string;
  tabAwayTitle: string;
  tabBackTitle: string;
  tabBackDurationMs: number;
  showNetworkInfo: boolean;
  supportedProtocols: string;
  recommendQuic: boolean;
  enableVisitorCounter: boolean;
}

const FALLBACK_SITE_CONFIG: SiteConfig = {
  siteName: 'xxx的小站',
  domain: 'amaoto.me',
  tagline: '种一棵树最好的时间是十年前，其次是当下。',
  tabAwayTitle: '再多看看嘛，外面在下雨呢 (´･ω･`)',
  tabBackTitle: '欢迎回来呀 (◍•ᴗ•◍)♡',
  tabBackDurationMs: 2600,
  showNetworkInfo: true,
  supportedProtocols: 'HTTP/2 · HTTP/3 (QUIC) · IPv6',
  recommendQuic: true,
  enableVisitorCounter: false,
};

export async function getSiteConfig(): Promise<SiteConfig> {
  const entry = await getEntry('site', 'site');
  if (!entry) return FALLBACK_SITE_CONFIG;
  return {
    ...FALLBACK_SITE_CONFIG,
    ...entry.data,
  };
}
