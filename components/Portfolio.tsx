// Portfolio: Fetches and displays Behance portfolio items with loading and animation
import { useEffect, useState } from 'react';
import AnchorImage from './include/AnchorImage';
import { motion } from 'framer-motion';
import { useLocalization } from '@/hooks/useLocalization';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { slideUpVariants } from '@/lib/animationVariants';

interface PortfolioItem {
    href: string;
    src: string;
    alt: string;
}

export default function Portfolio() {
    const [items, setItems] = useState<PortfolioItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [allLoaded, setAllLoaded] = useState(false);
    const { ref, controls } = useScrollAnimation();
    const l = useLocalization();

    useEffect(() => {
        const abortController = new AbortController();
        const signal = abortController.signal;

        async function fetchData() {
            try {
                const response = await fetch('/api/behance/rss', { signal });
                if (!response.ok) throw new Error('Network response was not ok');
                const rssItems: { link: string; title: string; content?: string }[] = await response.json();
                const imgRegex = /<img[^>]+src=['"]([^'"]+)['"]/;
                const processedItems = rssItems
                    .map((item): PortfolioItem | null => {
                        const match = item.content ? imgRegex.exec(item.content) : null;
                        if (match) {
                            return {
                                href: item.link,
                                src: match[1].replace('/404/', '/original/'),
                                alt: item.title,
                            };
                        }
                        return null;
                    })
                    .filter((item): item is PortfolioItem => item !== null);
                setItems(processedItems);
            } catch (error) {
                if (!signal.aborted) {
                    console.error('Failed to fetch data:', error);
                }
            } finally {
                if (!signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchData();
        return () => abortController.abort();
    }, []);

    useEffect(() => {
        const imagePromises = items.map(item => {
            return new Promise<void>((resolve, reject) => {
                const img = new window.Image();
                img.onload = () => resolve();
                img.onerror = () => reject();
                img.src = item.src;
            });
        });
        Promise.all(imagePromises)
            .then(() => setAllLoaded(true))
            .catch(() => setAllLoaded(false));
    }, [items]);

    useEffect(() => {
        controls.start(allLoaded ? 'visible' : 'hidden');
    }, [controls, allLoaded]);

    if (loading) {
        return (
            <section>
                <div className="mt-20">
                    <h3 className="text-3xl py-1 dark:text-white">{l.portfolioTitle}</h3>
                </div>
                <div className="flex justify-center items-center h-64">
                    <p className="text-md md:text-lg py-2 leading-8 text-gray-800 dark:text-gray-200">{l.loadingMessage}</p>
                </div>
            </section>
        );
    }

    return (
        <section ref={ref}>
            <motion.div
                className="mt-20"
                initial="hidden"
                animate={controls}
                variants={slideUpVariants}
                transition={{ duration: 0.5, delay: 0.1 }}
            >
                <h3 className="text-3xl py-1 dark:text-white">{l.portfolioTitle}</h3>
                <p className="text-md md:text-lg py-2 leading-8 text-black dark:text-white">
                    {l.portfolioIntro1}
                </p>
                <p className="text-md md:text-lg py-2 leading-8 text-black dark:text-white">
                    {l.portfolioIntro2}
                </p>
            </motion.div>
            <motion.div
                className="flex flex-col gap-10 py-10 lg:flex-row lg:flex-wrap"
                initial="hidden"
                animate={controls}
                variants={slideUpVariants}
                transition={{ duration: 0.5, delay: 0.2 }}
            >
                {items.map((item, index) => (
                    <div className="basis-1/3 flex-1" key={index}>
                        <AnchorImage href={item.href} src={item.src} alt={item.alt} />
                    </div>
                ))}
                {items.length % 2 !== 0 && <div className="basis-1/3 flex-1"></div>}
            </motion.div>
        </section>
    );
}
