import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { GITHUB } from '@/consts';

interface Issue {
  number: number;
  title: string;
  html_url: string;
  created_at: string;
  comments: number;
  pull_request?: unknown;
}

/** 受付中の話題（themeラベルの付いたIssue）をビルド時に読み込む */
const topics = defineCollection({
  loader: async () => {
    const token = process.env.GITHUB_TOKEN;
    const url = `https://api.github.com/repos/${GITHUB.repo}/issues?labels=${GITHUB.topicLabel}&state=open&per_page=100`;
    try {
      const res = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      });
      if (!res.ok) throw new Error(`GitHub API ${res.status}`);
      const issues = (await res.json()) as Issue[];
      return issues
        .filter((issue) => !issue.pull_request)
        .map((issue) => ({
          id: String(issue.number),
          title: issue.title.replace(/^(話題|テーマ)\s*[：:]\s*/, '').trim() || '（題名なし）',
          url: issue.html_url,
          createdAt: issue.created_at,
          comments: issue.comments,
        }));
    } catch (error) {
      // 公開用ビルドでは止める。話題が空のページで上書きしないため
      if (process.env.CI) throw error;
      console.warn('[topics] 話題を取得できなかったため、空の一覧で続けます。', error);
      return [];
    }
  },
  schema: z.object({
    title: z.string(),
    url: z.url(),
    createdAt: z.coerce.date(),
    comments: z.number(),
  }),
});

export const collections = { topics };
