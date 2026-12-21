"use client";

import React from "react";

const certifications = [
    { title: "HTML", issuer: "SoloLearn" },
    { title: "CSS", issuer: "SoloLearn" },
    { title: "JavaScript", issuer: "SoloLearn / NamasteDev" },
    { title: "React JS", issuer: "HackerRank" },
    { title: "AWS Cloud Practitioner Essentials", issuer: "FutureSkills Prime" },
];

const SecurityClearance = () => {
    return (
        <section className="container mx-auto px-5 md:px-8 py-8 md:py-12">
            <div className="border-t border-white/10 pt-8 md:pt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">Credentials</p>
                <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Certifications.</h2>
                <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
                    {certifications.map((certification) => (
                        <article key={certification.title} className="min-h-36 border-b border-r border-white/10 p-6">
                            <p className="text-lg font-semibold">{certification.title}</p>
                            <p className="mt-3 text-sm text-white/45">{certification.issuer}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default SecurityClearance;
