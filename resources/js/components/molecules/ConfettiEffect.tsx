import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

/**
 * ConfettiEffect Component
 *
 * Animated confetti particle system that creates celebratory visual effects.
 * Particles fall from the top of the screen with random positions, colors,
 * rotations, and velocities for a natural confetti look.
 *
 * Features:
 * - Randomly positioned particles
 * - Multiple particle colors (terracotta, sage, sky, lavender, warm stone)
 * - Random rotation animations
 * - Gravity-like falling motion
 * - Configurable particle count and duration
 * - Auto-cleanup after animation completes
 * - Performance optimized with Framer Motion
 *
 * @component
 * @example
 * ```tsx
 * // Basic confetti burst
 * <ConfettiEffect active={showConfetti} />
 *
 * // More particles, longer duration
 * <ConfettiEffect
 *   active={celebration}
 *   particleCount={100}
 *   duration={4}
 * />
 * ```
 */

export interface ConfettiEffectProps {
    /** Whether confetti is active */
    active: boolean;
    /** Number of confetti pieces (default: 50) */
    particleCount?: number;
    /** Animation duration in seconds (default: 3) */
    duration?: number;
    /** Additional className */
    className?: string;
}

interface Particle {
    id: number;
    x: number; // Horizontal position (0-100%)
    y: number; // Starting Y position (-10 to -50)
    rotation: number; // Initial rotation
    color: string; // Particle color
    size: number; // Particle size (8-16px)
}

const COLORS = [
    'bg-terracotta-400',
    'bg-terracotta-500',
    'bg-sage-400',
    'bg-sage-500',
    'bg-sky-400',
    'bg-sky-500',
    'bg-lavender-400',
    'bg-lavender-500',
    'bg-stone-400',
];

/**
 * Generate random particles with varied properties
 */
const generateParticles = (count: number): Particle[] => {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: -(Math.random() * 40 + 10), // Start above viewport
        rotation: Math.random() * 360,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: Math.random() * 8 + 8, // 8-16px
    }));
};

export const ConfettiEffect: React.FC<ConfettiEffectProps> = ({
    active,
    particleCount = 50,
    duration = 3,
    className,
}) => {
    const [particles, setParticles] = useState<Particle[]>([]);

    useEffect(() => {
        if (active) {
            setParticles(generateParticles(particleCount));
        } else {
            setParticles([]);
        }
    }, [active, particleCount]);

    if (!active || particles.length === 0) {
        return null;
    }

    return (
        <div
            className={cn(
                'pointer-events-none fixed inset-0 z-[60] overflow-hidden',
                className,
            )}
        >
            {particles.map((particle) => (
                <motion.div
                    key={particle.id}
                    className={cn('absolute rounded-sm', particle.color)}
                    style={{
                        left: `${particle.x}%`,
                        width: `${particle.size}px`,
                        height: `${particle.size}px`,
                    }}
                    initial={{
                        y: `${particle.y}vh`,
                        rotate: particle.rotation,
                        opacity: 1,
                    }}
                    animate={{
                        y: '110vh', // Fall below viewport
                        rotate: particle.rotation + (Math.random() * 720 - 360), // Spin
                        opacity: [1, 1, 0.8, 0.5, 0], // Fade out
                    }}
                    transition={{
                        duration: duration + Math.random() * 1, // Varied timing
                        ease: [0.25, 0.46, 0.45, 0.94], // Gravity-like easing
                    }}
                />
            ))}
        </div>
    );
};

export default ConfettiEffect;
