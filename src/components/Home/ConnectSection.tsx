"use client";

import React from "react";
import { NeonButton } from "@components/ui/NeonButton";

const ConnectSection = () => {
    const downloadResume = () => {
        const link = document.createElement("a");
        link.href = "/Saksham_FullstackDev_Resume.pdf";
        link.download = "Saksham_FullstackDev_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section id="contact" className="container mx-auto px-5 md:px-8 py-8 md:py-16 scroll-mt-24">
            <div className="rounded-[2rem] border border-neon-cyan/25 bg-neon-cyan p-6 md:p-12 text-black">
                <div className="grid lg:grid-cols-[1fr_auto] items-end gap-8">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em]">Contact</p>
                        <h2 className="mt-5 max-w-3xl text-4xl md:text-7xl font-semibold leading-[0.95] tracking-[-0.055em]">
                            Let&apos;s build something valuable.
                        </h2>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <NeonButton variant="secondary" className="border-black/25 text-black hover:border-black hover:bg-black hover:text-white" onClick={() => window.location.href = "mailto:sakshamved111@gmail.com"}>
                            Email me
                        </NeonButton>
                        <NeonButton variant="secondary" className="border-black/25 text-black hover:border-black hover:bg-black hover:text-white" onClick={downloadResume}>
                            Resume
                        </NeonButton>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ConnectSection;
