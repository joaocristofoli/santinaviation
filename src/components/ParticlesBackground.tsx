import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function StarField({ particleCount }: { particleCount: number }) {
    const pointsRef = useRef<THREE.Points>(null);
    const mousePosition = useRef({ x: 0, y: 0 });

    // Generate random positions for particles
    const positions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
        const i3 = i * 3;
        positions[i3] = (Math.random() - 0.5) * 10;
        positions[i3 + 1] = (Math.random() - 0.5) * 10;
        positions[i3 + 2] = (Math.random() - 0.5) * 10;
    }

    useEffect(() => {
        const handleMouseMove = (event: MouseEvent) => {
            // Normalize mouse position to -1 to 1 range
            mousePosition.current = {
                x: (event.clientX / window.innerWidth) * 2 - 1,
                y: -(event.clientY / window.innerHeight) * 2 + 1,
            };
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    useFrame((state) => {
        if (pointsRef.current) {
            const time = state.clock.getElapsedTime();

            // Smooth rotation
            pointsRef.current.rotation.y = time * 0.05;
            pointsRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;

            // Mouse interaction - subtle parallax effect
            const targetRotationY = mousePosition.current.x * 0.3;
            const targetRotationX = mousePosition.current.y * 0.3;

            // Smooth lerp to target rotation
            pointsRef.current.rotation.y += (targetRotationY - pointsRef.current.rotation.y) * 0.05;
            pointsRef.current.rotation.x += (targetRotationX - pointsRef.current.rotation.x) * 0.05;
        }
    });

    return (
        <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
            <PointMaterial
                transparent
                color="#D4AF37"
                size={0.02}
                sizeAttenuation={true}
                depthWrite={false}
                opacity={0.8}
            />
        </Points>
    );
}

// Função para detectar capacidade do dispositivo
function detectPerformanceLevel(): 'low' | 'medium' | 'high' {
    // Verifica se é mobile
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
        navigator.userAgent
    );

    if (isMobile) return 'low';

    // Tenta detectar pela memória (se disponível)
    const memory = (navigator as any).deviceMemory;
    if (memory) {
        if (memory <= 4) return 'low';
        if (memory <= 8) return 'medium';
        return 'high';
    }

    // Tenta detectar pelo número de cores de CPU
    const cores = navigator.hardwareConcurrency || 4;
    if (cores <= 2) return 'low';
    if (cores <= 4) return 'medium';
    return 'high';
}

export default function ParticlesBackground() {
    const canvasRef = useRef<HTMLDivElement>(null);
    const [performanceLevel] = useState(() => detectPerformanceLevel());

    // Ajusta número de partículas baseado na performance
    const particleCount = {
        low: 500,      // PC fraco ou mobile
        medium: 1000,  // PC médio
        high: 1500,    // PC bom
    }[performanceLevel];

    useEffect(() => {
        if (canvasRef.current) {
            canvasRef.current.style.position = 'fixed';
            canvasRef.current.style.top = '0';
            canvasRef.current.style.left = '0';
            canvasRef.current.style.width = '100%';
            canvasRef.current.style.height = '100%';
            canvasRef.current.style.zIndex = '-1';
            canvasRef.current.style.pointerEvents = 'none';
        }
    }, []);

    return (
        <div ref={canvasRef}>
            <Canvas
                camera={{ position: [0, 0, 3], fov: 75 }}
                style={{ background: 'transparent' }}
                dpr={performanceLevel === 'low' ? 1 : window.devicePixelRatio} // Reduz qualidade em PCs fracos
                performance={{ min: 0.5 }} // Permite frame rate mais baixo se necessário
            >
                <StarField particleCount={particleCount} />
            </Canvas>
        </div>
    );
}
