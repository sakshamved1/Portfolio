"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
    SiBootstrap,
    SiDocker,
    SiExpress,
    SiFastapi,
    SiFirebase,
    SiFlask,
    SiGit,
    SiGithubactions,
    SiGooglegemini,
    SiHtml5,
    SiJavascript,
    SiMongodb,
    SiMongoose,
    SiMysql,
    SiNodedotjs,
    SiPostman,
    SiPython,
    SiReact,
    SiRedux,
    SiRender,
    SiSocketdotio,
    SiTailwindcss,
    SiTypescript,
    SiVercel,
} from "react-icons/si";
import { FaAws, FaBrain, FaCode, FaDatabase, FaJava } from "react-icons/fa";
import type { IconType } from "react-icons";

const categories = [
    { id: "frontend", name: "Frontend", skills: ["HTML", "React.js", "Redux Toolkit", "Tailwind CSS", "Bootstrap", "Responsive Design"] },
    { id: "backend", name: "Backend", skills: ["Node.js", "Express.js", "REST APIs", "Flask", "FastAPI", "Socket.IO"] },
    { id: "database", name: "Database", skills: ["MongoDB", "Mongoose", "MySQL", "SQL"] },
    { id: "cloud", name: "Cloud & Tools", skills: ["Vercel", "Render", "AWS", "Firebase", "Git", "CI/CD"] },
    { id: "ai", name: "AI & Languages", skills: ["Gemini", "LLM Integration", "JavaScript", "Java", "Python", "TypeScript"] },
];

const skillIcons: Record<string, { icon: IconType; color: string }> = {
    HTML: { icon: SiHtml5, color: "#E34F26" },
    "React.js": { icon: SiReact, color: "#61DAFB" },
    "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
    "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
    Bootstrap: { icon: SiBootstrap, color: "#7952B3" },
    "Responsive Design": { icon: FaCode, color: "#8B9A6B" },
    "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
    "Express.js": { icon: SiExpress, color: "#8B8B8B" },
    Flask: { icon: SiFlask, color: "#45515E" },
    FastAPI: { icon: SiFastapi, color: "#009688" },
    "Socket.IO": { icon: SiSocketdotio, color: "#8B8B8B" },
    "REST APIs": { icon: SiPostman, color: "#FF6C37" },
    MongoDB: { icon: SiMongodb, color: "#47A248" },
    Mongoose: { icon: SiMongoose, color: "#880000" },
    MySQL: { icon: SiMysql, color: "#4479A1" },
    SQL: { icon: FaDatabase, color: "#8B9A6B" },
    AWS: { icon: FaAws, color: "#FF9900" },
    Firebase: { icon: SiFirebase, color: "#FFCA28" },
    Vercel: { icon: SiVercel, color: "#8B8B8B" },
    Render: { icon: SiRender, color: "#46E3B7" },
    Docker: { icon: SiDocker, color: "#2496ED" },
    "CI/CD": { icon: SiGithubactions, color: "#2088FF" },
    Git: { icon: SiGit, color: "#F05032" },
    Gemini: { icon: SiGooglegemini, color: "#8E75B2" },
    "LLM Integration": { icon: FaBrain, color: "#A78BFA" },
    JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
    TypeScript: { icon: SiTypescript, color: "#3178C6" },
    Python: { icon: SiPython, color: "#3776AB" },
    Java: { icon: FaJava, color: "#ED8B00" },
};

const TechArsenal = () => {
    const [activeCategory, setActiveCategory] = useState("frontend");
    const active = categories.find((category) => category.id === activeCategory) ?? categories[0];

    return (
        <section className="container mx-auto px-5 md:px-8 py-8 md:py-12">
            <div className="border-t border-white/10 pt-8 md:pt-10">
                <div className="grid lg:grid-cols-[0.72fr_1.28fr] gap-10">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">Capabilities</p>
                        <h2 className="mt-5 text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Selected technologies.</h2>
                    </div>
                    <div>
                        <div className="flex flex-wrap gap-2 pb-6">
                            {categories.map((category) => (
                                <button
                                    key={category.id}
                                    onClick={() => setActiveCategory(category.id)}
                                    className={`rounded-full border px-4 py-2 text-sm ${activeCategory === category.id ? "border-neon-cyan bg-neon-cyan text-black" : "border-white/12 text-white/60 hover:border-white/30 hover:text-white"}`}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>
                        <motion.div key={activeCategory} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="technology-grid grid grid-cols-2 md:grid-cols-3 overflow-hidden rounded-2xl">
                            {active.skills.map((skill) => {
                                const { icon: SkillIcon, color } = skillIcons[skill];
                                return (
                                    <div key={skill} className="technology-card flex min-h-24 items-center gap-3 p-4 md:p-5 text-sm font-medium">
                                        <SkillIcon aria-hidden="true" className="shrink-0 text-[1.35rem]" style={{ color }} />
                                        <span>{skill}</span>
                                    </div>
                                );
                            })}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechArsenal;
