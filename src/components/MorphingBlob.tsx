import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function MorphingBlob() {
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
    const [shouldRender, setShouldRender] = useState(true);

    useEffect(() => {
        // Detecta performance do dispositivo
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
        );
        const cores = navigator.hardwareConcurrency || 4;
        const memory = (navigator as any).deviceMemory || 8;

        // Não renderiza blob em dispositivos fracos
        if (isMobile || cores <= 2 || memory <= 4) {
            setShouldRender(false);
            return;
        }

        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        handleResize();
        window.addEventListener('resize', handleResize, { passive: true });
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    if (!shouldRender) {
        return null; // Não renderiza em dispositivos fracos
    }

    const size = Math.min(windowSize.width, windowSize.height) * 0.6;

    return (
        <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: `${size}px`,
            height: `${size}px`,
            pointerEvents: 'none',
            zIndex: 0,
            opacity: 0.15,
        }}>
            <svg
                viewBox="0 0 200 200"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: '100%', height: '100%', filter: 'blur(40px)' }}
            >
                <defs>
                    <linearGradient id="blobGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#C9A961" />
                        <stop offset="50%" stopColor="#D4AF37" />
                        <stop offset="100%" stopColor="#FFD700" />
                    </linearGradient>
                </defs>
                <motion.path
                    fill="url(#blobGradient)"
                    animate={{
                        d: [
                            'M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,40.4,76.8C27,84.6,11.2,87.6,-4.1,85.2C-19.4,82.8,-34.3,75,-47.8,65.4C-61.3,55.8,-73.4,44.4,-80.8,30.2C-88.2,16,-90.9,-1,-87.8,-17.1C-84.7,-33.2,-75.8,-48.4,-63.4,-56.2C-51,-64,-35.1,-64.4,-20.3,-70.4C-5.5,-76.4,8.2,-87.9,22.4,-91.6C36.6,-95.3,51.3,-91.2,63.8,-83.6',
                            'M37.8,-64.9C49.6,-58.4,60.2,-48.9,67.5,-36.8C74.8,-24.7,78.8,-9.9,78.3,4.8C77.8,19.5,72.8,34.1,64.3,46.3C55.8,58.5,43.8,68.3,30.3,74.4C16.8,80.5,1.8,83,-13.1,82.6C-28,82.2,-42.8,78.9,-55.4,71.5C-68,64.1,-78.4,52.6,-83.9,39C-89.4,25.4,-90,9.7,-86.3,-4.6C-82.6,-18.9,-74.6,-31.8,-64.6,-42.4C-54.6,-53,-42.6,-61.3,-29.8,-67.2C-17,-73.1,-3.4,-76.6,9.7,-75.2C22.8,-73.8,38.2,-67.5,51.4,-58.9',
                            'M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.8C64.8,56.4,53.8,69,40.4,76.8C27,84.6,11.2,87.6,-4.1,85.2C-19.4,82.8,-34.3,75,-47.8,65.4C-61.3,55.8,-73.4,44.4,-80.8,30.2C-88.2,16,-90.9,-1,-87.8,-17.1C-84.7,-33.2,-75.8,-48.4,-63.4,-56.2C-51,-64,-35.1,-64.4,-20.3,-70.4C-5.5,-76.4,8.2,-87.9,22.4,-91.6C36.6,-95.3,51.3,-91.2,63.8,-83.6'
                        ]
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </svg>
        </div>
    );
}
