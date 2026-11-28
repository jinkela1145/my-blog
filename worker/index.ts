interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsFetcher;
}

const REDIRECT_HOSTS = new Set(['www.amaoto.me', 'blog.amaoto.me']);
const CANONICAL_ORIGIN = 'https://amaoto.me';

// 在边缘层硬拦截被完全拉黑的四家爬虫（Anthropic、OpenAI、Kimi、GLM），防止无视 robots.txt 强抓
const BLOCKED_BOT_RE =
  /\b(ClaudeBot|Claude-SearchBot|Claude-User|Claude-Web|anthropic-ai|GPTBot|OAI-SearchBot|ChatGPT-User|KimiBot|Kimi-SearchBot|Kimi-User|MoonshotBot|ChatGLM-Spider|ZhipuBot|GLM-Bot)\b/i;

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 1. 将 www.amaoto.me 与 blog.amaoto.me 永久 301 重定向到主域名 amaoto.me
    if (REDIRECT_HOSTS.has(url.hostname.toLowerCase())) {
      const target = `${CANONICAL_ORIGIN}${url.pathname}${url.search}`;
      return Response.redirect(target, 301);
    }

    // 2. 允许所有爬虫正常读取 /robots.txt，但对其余路径硬拦截黑名单 AI 爬虫
    if (url.pathname !== '/robots.txt') {
      const ua = request.headers.get('user-agent') || '';
      if (BLOCKED_BOT_RE.test(ua)) {
        return new Response('Forbidden by robots policy.', {
          status: 403,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
