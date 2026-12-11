import { useState } from 'react';
import Image from 'next/image';
import AnimatedAnchor from './AnimatedAnchor';

// AnchorImage: An animated anchor wrapping a responsive image
interface AnchorImageProps {
    href: string;
    src: string;
    alt: string;
}

export default function AnchorImage({ href, src, alt }: AnchorImageProps) {
    const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
    const isLoaded = loadedSrc === src;

    return (
        <AnimatedAnchor href={href} hoverEffect={false}>
            <div className="relative aspect-video w-full bg-white dark:bg-black">
                <div
                    aria-hidden="true"
                    className={`absolute inset-0 rounded-lg bg-white transition-opacity duration-300 dark:bg-black motion-safe:animate-pulse ${isLoaded ? 'opacity-0' : 'opacity-100'}`}
                />
                <Image
                    src={src}
                    alt={alt}
                    className={`object-cover border-2 rounded-lg transition-all duration-500 motion-reduce:transition-none hover:border-blue-400 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    onLoad={() => setLoadedSrc(src)}
                />{' '}
            </div>
        </AnimatedAnchor>
    );
}
