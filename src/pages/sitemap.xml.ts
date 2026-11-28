import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site?.origin || 'https://amaoto.me').replace(/\/$/, '');

  const posts = (await getCollection('posts')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const latestDate = (posts[0]?.data.pubDate || new Date()).toISOString().slice(0, 10);

  const urls = [
    `  <url>\n    <loc>${baseUrl}/</loc>\n    <lastmod>${latestDate}</lastmod>\n  </url>`,
    ...posts.map((post) => {
      const postUrl = `${baseUrl}/posts/${encodeURIComponent(post.id)}`;
      const dateStr = post.data.pubDate.toISOString().slice(0, 10);
      return `  <url>\n    <loc>${postUrl}</loc>\n    <lastmod>${dateStr}</lastmod>\n  </url>`;
    }),
  ].join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
