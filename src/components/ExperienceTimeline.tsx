"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

interface ExperienceItem {
    id: number;
    title: string;
    role: string;
    period: string;
    desc: string;
    type: "work" | "education";
}

const experiences: ExperienceItem[] = [
    {
        id: 1,
        title: "IIM Bodh Gaya",
        role: "MBA Candidate",
        period: "2025 - 2027",
        desc: "Specializing in IT & Operations. Member of Inspire E-Cell.",
        type: "education",
    },
    {
        id: 2,
        title: "Tata Consultancy Services (TCS)",
        role: "SAP Consultant",
        period: "2023 - 2025",
        desc: "Reduced financial closure time by 40% using SAP FI/CO modules. Automated data reconciliation processes.",
        type: "work",
    },
    {
        id: 3,
        title: "Data Analyst Intern",
        role: "Intern",
        period: "2023 - 2023",
        desc: "Analyzed large datasets using SQL and Python to drive business insights.",
        type: "work",
    },
];

export default function ExperienceTimeline() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"],
    });

    const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section id="experience" className="relative py-20 px-4">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center text-white mb-20 text-glow">
                CAREER <span className="text-electric-amber">LOGS</span>
            </h2>

            <div ref={containerRef} className="relative max-w-4xl mx-auto">
                {/* Central Energy Beam */}
                <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10 z-0">
                    <motion.div
                        style={{ height }}
                        className="w-full bg-electric-amber shadow-[0_0_15px_#FFBF00]"
                    />
                </div>

                <div className="space-y-12">
                    {experiences.map((exp, index) => (
                        <div
                            key={exp.id}
                            className={`relative flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"
                                }`}
                        >
                            {/* Timeline Dot */}
                            <div className="absolute left-[20px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 bg-obsidian border-2 border-electric-amber rounded-full z-10 shadow-[0_0_10px_#FFBF00]">
                                <div className="absolute inset-0 bg-electric-amber animate-ping opacity-75 rounded-full" />
                            </div>

                            {/* Content Card */}
                            <div className="ml-12 md:ml-0 md:w-1/2 w-full">
                                <motion.div
                                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    className="glass-panel p-6 rounded-lg relative overflow-hidden group hover:border-electric-amber/50 transition-colors"
                                >
                                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                                        {exp.type === "work" ? <Briefcase size={64} /> : <GraduationCap size={64} />}
                                    </div>

                                    <span className="text-cyber-blue font-mono text-xs">{exp.period}</span>
                                    <h3 className="text-xl font-bold font-michroma text-white mt-1 mb-2">{exp.title}</h3>
                                    <h4 className="text-electric-amber font-semibold mb-2">{exp.role}</h4>
                                    <p className="text-gray-400 text-sm leading-relaxed">{exp.desc}</p>
                                </motion.div>
                            </div>

                            {/* Empty Space for Grid */}
                            <div className="hidden md:block md:w-1/2" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
