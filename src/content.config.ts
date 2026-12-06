import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string().default('手账随笔'),
    tags: z.array(z.string()).default([]),
    sticker: z.string().default('🍓'),
    weather: z.string().default('☀️ 晴朗微风'),
    mood: z.string().default('✨ 灵感满满'),
    readingTime: z.string().default('4 min'),
    human: z.union([z.number(), z.string()]).optional(),
    humanRate: z.union([z.number(), z.string()]).optional(),
    color: z.enum(['pink', 'mint', 'lemon', 'lavender', 'peach']).default('pink'),
    featured: z.boolean().default(false),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: 'site.md', base: './src/content' }),
  schema: z.object({
    siteName: z.string().default('xxx的小站'),
    domain: z.string().default('amaoto.me'),
    tagline: z.string().default('种一棵树最好的时间是十年前，其次是当下。'),
    taglines: z
      .array(z.string())
      .default([
        '种一棵树最好的时间是十年前，其次是当下。',
        '今朝有酒今朝醉，明日愁来明日愁。',
      ]),
    tabAwayTitle: z.string().default('再回来看看嘛'),
    tabBackTitle: z.string().default('欢迎回来呀 (◍•ᴗ•◍)♡'),
    tabBackDurationMs: z.number().int().min(500).max(15000).default(2600),
    showNetworkInfo: z.boolean().default(true),
    supportedProtocols: z.string().default('HTTP/2 · HTTP/3 (QUIC) · IPv6'),
    recommendQuic: z.boolean().default(true),
    launchDate: z.string().default('2026-11-22'),
    enableVisitorCounter: z.boolean().default(false),
  }),
});

export const collections = { posts, site };
