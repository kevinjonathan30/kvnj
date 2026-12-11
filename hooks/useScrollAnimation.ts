import { useEffect } from 'react';
import { useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export function useScrollAnimation(threshold: number = 0.1) {
    const controls = useAnimation();
    const { ref, inView } = useInView({ threshold });

    useEffect(() => {
        controls.start(inView ? 'visible' : 'hidden');
    }, [controls, inView]);

    return { ref, controls };
}
