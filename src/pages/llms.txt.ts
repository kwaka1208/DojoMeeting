import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { FAQ, LINKS, SITE } from '@/consts';

export const GET: APIRoute = async ({ site }) => {
  const topics = await getCollection('topics');
  const lines = [
    `# ${SITE.name}`, '', `> ${SITE.description}`, '',
    '## リンク', '',
    `- [トップページ](${new URL(import.meta.env.BASE_URL, site)}): DojoMeetingの紹介、参加と開催の方法`,
    `- [connpass](${LINKS.connpass}): 開催予定の確認と参加申し込み`,
    `- [話題を出す](${LINKS.newTopic}): 話したい話題の投稿`, '',
    '## 受付中の話題', '',
    ...topics.map(({ data }) => `- [${data.title.replace(/[[\]\n]/g, ' ')}](${data.url})`), '',
    '## よくある質問', '',
    ...FAQ.flatMap(({ q, a }) => [`### ${q}`, '', a, '']),
  ];
  return new Response(lines.join('\n'));
};
