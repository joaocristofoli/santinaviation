import { useRef, useState, useEffect, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface MagneticButtonProps {
    children: ReactNode;
    className?: string;
    onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
    variant?: 'primary' | 'outline' | 'ghost';
}

export default function MagneticButton({
    children,
    className = '',
    onClick,
    variant = 'primary'
}: MagneticButtonProps) {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isLowPerformance, setIsLowPerformance] = useState(false);

    useEffect(() => {
        // Detecta se é dispositivo de baixa performance
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
        );
        const cores = navigator.hardwareConcurrency || 4;
        setIsLowPerformance(isMobile || cores <= 2);
    }, []);

    useEffect(() => {
        const button = buttonRef.current;
        if (!button || isLowPerformance) return; // Desabilita efeito magnético em dispositivos fracos

        const handleMouseMove = (e: MouseEvent) => {
            const rect = button.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;

            const deltaX = e.clientX - centerX;
            const deltaY = e.clientY - centerY;

            const distance = Math.sqrt(deltaX ** 2 + deltaY ** 2);
            const maxDistance = 100; // Magnetic effect radius

            if (distance < maxDistance) {
                const power = (maxDistance - distance) / maxDistance;
                setPosition({
                    x: deltaX * power * 0.3,
                    y: deltaY * power * 0.3,
                });
            } else {
                setPosition({ x: 0, y: 0 });
            }
        };

        const handleMouseLeave = () => {
            setPosition({ x: 0, y: 0 });
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        button.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            button.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [isLowPerformance]);

    const variantClass = {
        primary: 'btn-primary',
        outline: 'btn-outline',
        ghost: 'btn-ghost',
    }[variant];

    return (
        <motion.button
            ref={buttonRef}
            className={`btn ${variantClass} ${className}`}
            onClick={onClick}
            animate={{
                x: position.x,
                y: position.y,
            }}
            transition={{
                type: 'spring',
                stiffness: 150,
                damping: 15,
                mass: 0.1,
            }}
            whileHover={{ scale: isLowPerformance ? 1 : 1.05 }} // Desabilita scale em dispositivos fracos
            whileTap={{ scale: 0.95 }}
        >
            {children}
        </motion.button>
    );
}
