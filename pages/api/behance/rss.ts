// API route: Fetches and parses Behance RSS feed
import Parser from 'rss-parser';
import type { NextApiRequest, NextApiResponse } from 'next';

interface BehanceItem {
    title?: string;
    link?: string;
    content?: string;
}

const parser = new Parser<BehanceItem>();

export default async function handler(_req: NextApiRequest, res: NextApiResponse<BehanceItem[] | { error: string }>) {
    const rssUrl = 'https://www.behance.net/feeds/user?username=kevinjonathan3010';
    try {
        const response = await fetch(rssUrl);
        const xml = await response.text();
        const feed = await parser.parseString(xml);
        res.status(200).json(feed.items);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch RSS feed' });
    }
}
