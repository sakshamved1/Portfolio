"use client";

import React from "react";

const RecentWorkNew = () => {
    return (
        <section className="container mx-auto px-5 md:px-8 py-8 md:py-12">
            <div className="border-t border-white/10 pt-8 md:pt-10">
                <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-8 lg:gap-16">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">Education</p>
                        <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Academic background.</h2>
                    </div>
                    <article className="border-b border-t border-white/10 py-7 md:py-9">
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                            <div>
                                <h3 className="text-xl md:text-2xl font-semibold">Master of Computer Applications</h3>
                                <p className="mt-2 text-sm text-white/55">Parul Institute of Engineering and Technology</p>
                            </div>
                            <p className="shrink-0 rounded-full border border-white/12 px-3 py-1.5 text-xs text-white/55">2025 — 2027</p>
                        </div>
                        <p className="mt-6 max-w-2xl text-base leading-7 text-white/55">
                            Pursuing advanced study in computer applications while applying MERN stack, Python, REST API, and AI engineering skills to practical projects.
                        </p>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default RecentWorkNew;
