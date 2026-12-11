import Link from 'next/link';
import type { ReactNode } from 'react';

// AnimatedAnchor: A wrapper for animated anchor links
interface AnimatedAnchorProps {
    children: ReactNode;
    href?: string;
    openInNewTab?: boolean;
    className?: string;
    hoverEffect?: boolean;
}

export default function AnimatedAnchor({
    children,
    href,
    openInNewTab = true,
    className,
    hoverEffect = true,
}: AnimatedAnchorProps) {
    const baseClass = hoverEffect
        ? 'transition-all motion-reduce:transition-none hover:opacity-75 motion-reduce:hover:opacity-100 active:opacity-50 motion-reduce:active:opacity-100 ease-in-out'
        : 'transition-all motion-reduce:transition-none ease-in-out';

    return (
        <div className={baseClass}>
            {href ? (
                <Link
                    href={href}
                    target={openInNewTab ? '_blank' : undefined}
                    rel={openInNewTab ? 'noopener' : undefined}
                    className={className}
                >
                    {children}
                </Link>
            ) : (
                children
            )}
        </div>
    );
}
