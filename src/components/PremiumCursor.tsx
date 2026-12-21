"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const PremiumCursor = () => {
    const [enabled, setEnabled] = useState(false);
    const [hovering, setHovering] = useState(false);
    const ringRef = useRef<HTMLDivElement>(null);
    const dotX = useMotionValue(-100);
    const dotY = useMotionValue(-100);
    const ringX = useSpring(dotX, { stiffness: 260, damping: 24, mass: 0.35 });
    const ringY = useSpring(dotY, { stiffness: 260, damping: 24, mass: 0.35 });

    useEffect(() => {
        if (!window.matchMedia("(pointer: fine)").matches) return;
        setEnabled(true);

        const handleMove = (event: MouseEvent) => {
            dotX.set(event.clientX);
            dotY.set(event.clientY);
        };
        const handleOver = (event: MouseEvent) => {
            const target = event.target as HTMLElement;
            setHovering(Boolean(target.closest("a, button, input, textarea, [role='button']")));
        };
        const handleLeave = () => setHovering(false);

        window.addEventListener("mousemove", handleMove);
        document.addEventListener("mouseover", handleOver);
        document.documentElement.addEventListener("mouseleave", handleLeave);

        return () => {
            window.removeEventListener("mousemove", handleMove);
            document.removeEventListener("mouseover", handleOver);
            document.documentElement.removeEventListener("mouseleave", handleLeave);
        };
    }, [dotX, dotY]);

    if (!enabled) return null;

    return (
        <div className="premium-cursor" aria-hidden="true">
            <motion.div className="premium-cursor-dot" style={{ x: dotX, y: dotY }} />
            <motion.div
                ref={ringRef}
                className={`premium-cursor-ring ${hovering ? "is-hovering" : ""}`}
                style={{ x: ringX, y: ringY }}
            />
        </div>
    );
};

export default PremiumCursor;
