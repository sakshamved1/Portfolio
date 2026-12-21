"use client";

import React from "react";
import { TEducation } from "@type/Eduction";

type Props = {
    educations: TEducation[];
};

const AcademicLog = ({ educations }: Props) => {
    return (
        <section className="container mx-auto px-5 md:px-8 py-8 md:py-12">
            <div className="border-t border-white/10 pt-8 md:pt-10">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">Education</p>
                <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Academic record.</h2>
                <div className="mt-10 border-t border-white/10">
                    {educations.map((education) => (
                        <article key={`${education.degree}-${education.date}`} className="grid md:grid-cols-[1fr_1fr_auto] gap-4 border-b border-white/10 py-7">
                            <div>
                                <h3 className="text-lg font-semibold">{education.degree}</h3>
                                <p className="mt-1 text-sm text-white/50">{education.program}</p>
                            </div>
                            <p className="text-sm text-white/55">{education.institution}<br /><span className="text-white/35">{education.location}</span></p>
                            <p className="text-sm text-white/55">{education.date}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AcademicLog;
