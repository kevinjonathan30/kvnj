import AnimatedAnchor from './AnimatedAnchor';
import type { MouseEventHandler, ReactNode } from 'react';

/**
 * Polymorphic Button/Link Component
 * Renders as a button when onClick is provided, as a link when href is provided
 */
interface ButtonProps {
    children: ReactNode;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    href?: string;
    openInNewTab?: boolean;
    className?: string;
    useStyle?: boolean;
}

export default function Button({
    children,
    onClick,
    href,
    openInNewTab = true,
    className,
    useStyle = true,
}: ButtonProps) {
    const styledClass = useStyle
        ? 'bg-blue-500 dark:bg-blue-400 text-white dark:text-black font-semibold px-4 py-2 rounded-3xl'
        : 'text-black dark:text-white font-semibold px-4 py-2';

    // Render as link if href is provided
    if (href) {
        return (
            <AnimatedAnchor href={href} openInNewTab={openInNewTab} className={className}>
                <span className={styledClass}>{children}</span>
            </AnimatedAnchor>
        );
    }

    // Render as button by default
    return (
        <AnimatedAnchor className={className}>
            <button onClick={onClick} className={styledClass}>
                {children}
            </button>
        </AnimatedAnchor>
    );
}
