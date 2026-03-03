// ============================================================
// FSM Pro — Premium MagneticButton
// High-end interaction that pulls towards the cursor
// ============================================================

import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({
    children,
    className = '',
    onClick,
    variant = 'premium' // 'premium' or 'ghost'
}) {
    const ref = useRef(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { height, width, left, top } = ref.current.getBoundingClientRect();
        const middleX = clientX - (left + width / 2);
        const middleY = clientY - (top + height / 2);
        setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
    };

    const reset = () => {
        setPosition({ x: 0, y: 0 });
    };

    const { x, y } = position;

    return (
        <motion.button
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={reset}
            onClick={onClick}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className={`
        ${variant === 'premium' ? 'btn-premium' : 'btn-ghost'}
        ${className}
      `}
        >
            <motion.span
                className="relative z-10 flex items-center gap-2"
                animate={{ x: x * 0.5, y: y * 0.5 }}
            >
                {children}
            </motion.span>
        </motion.button>
    );
}
