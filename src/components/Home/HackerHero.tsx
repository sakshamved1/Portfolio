"use client";

import React from "react";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { NeonButton } from "@components/ui/NeonButton";
import profileImage from "../../assets/Profile.png";
import Image from "next/image";

const HackerHero = () => {
    const downloadResume = () => {
        const link = document.createElement("a");
        link.href = "/Saksham_FullstackDev_Resume.pdf";
        link.download = "Saksham_FullstackDev_Resume.pdf";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <section className="relative min-h-[calc(100vh-20rem)] container mx-auto px-5 md:px-8 flex items-center py-16">
            <div className="grid w-full grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-20 items-center">
                <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                    <div className="mb-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-neon-cyan">
                        <span className="h-px w-8 bg-neon-cyan" />
                        Full-stack developer
                    </div>
                    <h1 className="max-w-3xl text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.88] font-semibold tracking-[-0.065em] text-white">
                        Saksham<br />Ved
                    </h1>
                    <div className="mt-7 min-h-14 text-xl md:text-2xl text-white/65">
                        <TypeAnimation
                            sequence={["I build reliable full-stack products.", 1800, "I integrate AI into practical workflows.", 1800, "I turn ideas into scalable software.", 1800]}
                            wrapper="span"
                            speed={55}
                            repeat={Infinity}
                        />
                    </div>
                    <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-white/55">
                        MERN Stack and Python developer focused on secure APIs, real-time systems, and thoughtful product experiences.
                    </p>
                    <div className="mt-9 flex flex-col sm:flex-row gap-3">
                        <NeonButton variant="primary" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>View projects</NeonButton>
                        <NeonButton variant="secondary" className="hero-resume-button inline-flex items-center gap-2 justify-center" onClick={downloadResume}>
                            Download resume
                        </NeonButton>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="mt-10 flex items-center gap-3 text-sm font-bold text-white/45"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-60" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
                        </span>
                        Available for software engineering opportunities
                    </motion.div>
                </motion.div>

                <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
                    <div className="relative mx-auto aspect-[4/5] max-h-[680px] w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03]">
                        <Image src={profileImage} alt="Saksham Ved" fill sizes="(max-width: 1024px) 90vw, 520px" className="object-cover object-center" />
                        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />
                    </div>
                    <div className="hero-location-card absolute -bottom-5 left-5 right-5 flex justify-between rounded-2xl border border-white/10 bg-black/90 px-5 py-4 text-xs md:text-sm backdrop-blur-xl">
                        <span className="hero-location-label">Location</span>
                        <span className="hero-location-value font-medium">Vadodara, India</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HackerHero;
