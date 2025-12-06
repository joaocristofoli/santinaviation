import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxSectionProps {
    children: React.ReactNode;
    speed?: number; // 0 = não move, 1 = move normal, >1 = move mais rápido, <1 = move mais devagar
    className?: string;
    style?: React.CSSProperties;
}

export default function ParallaxSection({
    children,
    speed = 0.5,
    className = '',
    style = {}
}: ParallaxSectionProps) {
    const ref = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "end start"]
    });

    // Transforma scroll em movimento Y
    // Speed < 1 = mais devagar (background)
    // Speed > 1 = mais rápido (foreground)
    const y = useTransform(scrollYProgress, [0, 1], [0, (speed - 1) * 100]);

    return (
        <motion.div
            ref={ref}
            style={{ y, ...style }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
