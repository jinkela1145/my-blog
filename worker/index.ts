interface AssetsFetcher {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: AssetsFetcher;
}

const REDIRECT_HOSTS = new Set(['www.amaoto.me', 'blog.amaoto.me']);
const CANONICAL_ORIGIN = 'https://amaoto.me';

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // 将 www.amaoto.me 与 blog.amaoto.me 永久 301 重定向到主域名 amaoto.me（保留路径与参数）
    if (REDIRECT_HOSTS.has(url.hostname.toLowerCase())) {
      const target = `${CANONICAL_ORIGIN}${url.pathname}${url.search}`;
      return Response.redirect(target, 301);
    }

    return env.ASSETS.fetch(request);
  },
};
