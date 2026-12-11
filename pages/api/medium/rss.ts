// API route: Fetches and parses Medium RSS feed
import Parser from 'rss-parser';
import type { NextApiRequest, NextApiResponse } from 'next';

interface MediumItem {
    title?: string;
    link?: string;
    pubDate?: string;
}

const parser = new Parser<MediumItem>();

export default async function handler(_req: NextApiRequest, res: NextApiResponse<MediumItem[] | { error: string }>) {
    const rssUrl = 'https://kevin-writes.medium.com/feed';
    try {
        const response = await fetch(rssUrl);
        const xml = await response.text();
        const feed = await parser.parseString(xml);
        res.status(200).json(feed.items);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch RSS feed' });
    }
}
