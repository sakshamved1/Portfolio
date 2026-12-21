"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

interface NeonButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary";
    children: React.ReactNode;
}

export const NeonButton: React.FC<NeonButtonProps> = ({
    variant = "primary",
    className,
    children,
    ...props
}) => {
    const baseStyles =
        "relative inline-flex items-center justify-center min-h-12 px-6 py-3 rounded-full font-semibold text-sm text-center transition-all duration-300 overflow-hidden";

    const variants = {
        primary: "bg-neon-cyan border border-neon-cyan text-black hover:bg-white hover:border-white",
        secondary: "bg-transparent border border-white/20 text-white hover:border-white/50",
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            className={twMerge(clsx(baseStyles, variants[variant], className))}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            <div className="absolute inset-0 z-0 bg-white/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </motion.button>
    );
};
