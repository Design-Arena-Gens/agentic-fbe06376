import { XMLParser } from 'fast-xml-parser';

export type NewsItem = {
  title: string;
  description: string;
  link: string;
  publishedAt: string;
};

const RSS_URL =
  'https://news.google.com/rss/search?q=inteligencia+artificial+deporte+OR+IA+deportiva&hl=es-419&gl=ES&ceid=ES:es';

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: '',
});

export async function fetchSportsAINews(): Promise<NewsItem[]> {
  const response = await fetch(RSS_URL, {
    headers: {
      'User-Agent':
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36',
    },
    next: {
      revalidate: 60 * 30,
    },
  });

  if (!response.ok) {
    throw new Error(`No se pudo obtener el feed de noticias (${response.status})`);
  }

  const xml = await response.text();
  const data = parser.parse(xml);

  const channel = data.rss?.channel;
  if (!channel) {
    return [];
  }

  const rawItems = Array.isArray(channel.item) ? channel.item : [channel.item];

  type RawItem = {
    title?: unknown;
    description?: unknown;
    link?: unknown;
    pubDate?: unknown;
  };

  return rawItems
    .filter(Boolean)
    .map((item: RawItem) => {
      const title = (item.title ?? '').toString();
      const description = (item.description ?? '').toString().replace(/<[^>]+>/g, '').trim();
      const link = (item.link ?? '').toString();
      const publishedAt = (item.pubDate ?? '').toString();

      return {
        title,
        description,
        link,
        publishedAt,
      } satisfies NewsItem;
    })
    .filter((item: NewsItem) => item.title && item.description);
}
