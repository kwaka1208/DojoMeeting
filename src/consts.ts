const REPO = 'kwaka1208/DojoMeeting';
const REPO_URL = `https://github.com/${REPO}`;

export const SITE = {
  name: 'DojoMeeting',
  title: 'DojoMeeting｜CoderDojoのことを話す集まり',
  description:
    'DojoMeetingは、CoderDojoに関心のある人たちが気軽につながり、情報交換を楽しむ場です。運営の悩みも、うまくいった工夫も、新しいツールの話も。参加経験や年齢を問わず、オンラインでも対面でも集まれます。',
} as const;

export const GITHUB = { repo: REPO, topicLabel: 'theme' } as const;

export const LINKS = {
  repo: REPO_URL,
  connpass: 'https://dojo-meeting.connpass.com/',
  topics: `${REPO_URL}/issues?q=is%3Aissue+state%3Aopen+label%3Atheme`,
  newTopic: `${REPO_URL}/issues/new?template=00_theme.yml`,
  requestConnpass: `${REPO_URL}/issues/new?template=01_connpass.yml`,
} as const;

export const NAV = [
  { label: 'みんなの話題', href: '#topics' },
  { label: '集まり方', href: '#style' },
  { label: '来てほしい人', href: '#people' },
  { label: '開いてみる', href: '#host' },
  { label: '質問', href: '#faq' },
] as const;

export const FAQ = [
  {
    q: 'CoderDojoに参加していなくても参加できますか？',
    a: 'はい、参加できます。DojoMeetingは、CoderDojoに参加しているかどうかも年齢も問いません。興味や関心があれば、どなたでも歓迎します。',
  },
  {
    q: '出した話題は必ず取り上げられますか？',
    a: '必ず取り上げられるとは限りません。反対に、事前に出ていない話題をその場で自由に話すこともできます。',
  },
  {
    q: '自分の地域でDojoMeetingを開いてもいいですか？',
    a: 'はい、どなたでも開けます。各地域でCoderDojoを運営している方も、自由にDojoMeetingを開催してください。決まったルールや形式はありません。',
  },
  {
    q: '開催にconnpassは必要ですか？',
    a: '必須ではありません。告知や参加者の募集に使いたい方は、DojoMeetingのconnpassを利用できます。GitHubのIssueからconnpassのアカウントをお知らせください。',
  },
] as const;
