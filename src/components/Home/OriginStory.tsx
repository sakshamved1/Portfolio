"use client";

import React from "react";
import { motion } from "framer-motion";

const stats = [
    { label: "Education", value: "MCA" },
    { label: "AI projects", value: "4+" },
    { label: "Hackathons", value: "SIH, Odoo" },
];

const OriginStory = () => {
    return (
        <section id="about" className="container mx-auto px-5 md:px-8 py-8 md:py-12 scroll-mt-24">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: "easeOut" }}
                className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10 lg:gap-16 border-t border-white/10 pt-8 md:pt-10"
            >
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">About</p>
                    <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-[-0.04em]">
                        Software with purpose, built with care.
                    </h2>
                </div>
                <div className="max-w-3xl">
                    <p className="text-xl md:text-2xl leading-relaxed text-white/90">
                        I&apos;m a Full-Stack Software Engineer pursuing an MCA, with experience across the MERN stack and Python.
                    </p>
                    <p className="mt-6 text-base md:text-lg leading-8 text-white/55">
                        My work covers secure REST APIs, real-time communication, AI integrations, and responsive product interfaces. I prioritize clean implementation, reliable deployment, and measurable outcomes.
                    </p>
                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 border-y border-white/10">
                        {stats.map((stat) => (
                            <div key={stat.label} className="py-5 sm:px-5 sm:first:pl-0 border-b sm:border-b-0 sm:border-r last:border-b-0 last:border-r-0 border-white/10">
                                <p className="text-2xl md:text-3xl font-semibold text-white">{stat.value}</p>
                                <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/40">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default OriginStory;
