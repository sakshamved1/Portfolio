"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
    {
        id: "placify",
        title: "Placify",
        label: "AI Placement Platform",
        description: "An AI-powered placement platform connecting students with opportunities and helping them prepare for applications.",
        highlights: ["Processes 500+ student profiles", "Matches candidates with Indian IT openings", "Provides ATS-focused resume analysis"],
        tech: ["React", "Node.js", "MongoDB", "WebSockets", "Gemini"],
        liveUrl: "https://placifyaii.netlify.app/",
        preview: "/images/projects/placify-preview.webp",
    },
    {
        id: "inventra",
        title: "Inventra AI",
        label: "Inventory Intelligence",
        description: "A smart inventory platform combining AI-assisted insights with real-time stock monitoring and secure workflows.",
        highlights: ["AI-assisted inventory insights", "Real-time stock monitoring", "Secure APIs and role-based access"],
        tech: ["MERN", "Gemini", "Mongoose", "Tailwind CSS"],
        liveUrl: "https://inventraaai.netlify.app/",
        preview: "/images/projects/inventra-preview.webp",
    },
    {
        id: "fasalniti",
        title: "FasalNiti AI",
        label: "Agricultural Decision Platform",
        description: "An agricultural decision-support platform helping farmers make informed choices across markets and crop planning.",
        highlights: ["Mandi price comparison and logistics", "Storage and buyer negotiation support", "Crop analysis and scheme discovery"],
        tech: ["React", "Node.js", "MongoDB", "Socket.IO", "FastAPI"],
        liveUrl: "https://fasal-niti-for-farmers.vercel.app/",
        preview: "/images/projects/fasalniti-preview.png",
    },
    {
        id: "shipyard",
        title: "ShipYard",
        label: "Feature Request Portal",
        description: "A public roadmap and feedback portal for collecting feature requests and managing product discussions.",
        highlights: ["Public roadmap and feature voting", "Threaded Markdown discussions", "Admin Kanban workflows"],
        tech: ["React 19", "TypeScript", "Express", "MongoDB", "JWT"],
        liveUrl: "https://shipyardproject.vercel.app/",
        preview: "/images/projects/shipyard-preview.png",
    },
];

const RecentProjectsNew = () => {
    const [activeProject, setActiveProject] = useState(projects[0].id);
    const active = projects.find((project) => project.id === activeProject) ?? projects[0];

    return (
        <section id="projects" className="container mx-auto px-5 md:px-8 py-8 md:py-12 scroll-mt-24">
            <div className="border-t border-white/10 pt-8 md:pt-10">
                <div className="mb-10 flex items-end justify-between gap-6">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">Selected work</p>
                        <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Projects.</h2>
                    </div>
                    <p className="hidden md:block max-w-sm text-sm leading-6 text-white/45">Full-stack products built around practical user needs and measurable outcomes.</p>
                </div>
                <div className="grid lg:grid-cols-[0.38fr_0.62fr] gap-6 lg:gap-10">
                    <div className="flex flex-col border-t border-white/10">
                        {projects.map((project) => (
                            <button
                                key={project.id}
                                onClick={() => setActiveProject(project.id)}
                                className={`border-b border-white/10 py-5 text-left ${activeProject === project.id ? "text-neon-cyan" : "text-white/55 hover:text-white"}`}
                            >
                                <span className="block text-lg font-semibold">{project.title}</span>
                                <span className="mt-1 block text-xs uppercase tracking-[0.12em] opacity-70">{project.label}</span>
                            </button>
                        ))}
                    </div>
                    <motion.div key={active.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[1.5rem] border border-white/10 bg-white/[0.025] p-5 md:p-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neon-cyan">{active.label}</p>
                        <div className="mt-3 flex flex-wrap items-start justify-between gap-4">
                            <h3 className="text-3xl md:text-4xl font-semibold tracking-[-0.04em]">{active.title}</h3>
                            <a
                                href={active.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-neon-cyan px-5 py-2.5 text-sm font-semibold text-black transition-transform hover:scale-[1.02]"
                            >
                                View live project
                                <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
                            </a>
                        </div>
                        <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">{active.description}</p>
                        <ul className="mt-5 grid gap-2 sm:grid-cols-2 text-sm text-white/70">
                            {active.highlights.map((highlight) => (
                                <li key={highlight} className="flex items-start gap-2">
                                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neon-cyan" />
                                    {highlight}
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6 flex flex-wrap gap-2">
                            {active.tech.map((technology) => (
                                <span key={technology} className="rounded-full border border-white/12 px-3 py-1.5 text-xs text-white/65">{technology}</span>
                            ))}
                        </div>
                        <div className="mt-7 overflow-hidden rounded-xl border border-white/10 bg-white/[0.04]">
                            <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                                <span className="h-2 w-2 rounded-full bg-[#f28b82]" />
                                <span className="h-2 w-2 rounded-full bg-[#fbbc04]" />
                                <span className="h-2 w-2 rounded-full bg-[#34a853]" />
                                <span className="ml-3 truncate text-xs text-white/45">
                                    {active.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                                </span>
                            </div>
                            {active.preview ? (
                                <Image
                                    src={active.preview}
                                    alt={active.id === "shipyard" ? "Illustrative ShipYard feature-request and roadmap interface" : `${active.title} live website preview`}
                                    width={1280}
                                    height={900}
                                    sizes="(max-width: 1024px) 90vw, 700px"
                                    unoptimized
                                    className="h-auto max-h-[440px] w-full object-cover object-top"
                                />
                            ) : null}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default RecentProjectsNew;
