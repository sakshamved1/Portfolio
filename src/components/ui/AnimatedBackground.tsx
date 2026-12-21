"use client";

import React from "react";

export const AnimatedBackground = () => {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px]"></div>
            <div className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-neon-cyan/[0.06] blur-[120px]" />
        </div>
    );
};
