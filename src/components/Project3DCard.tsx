"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const ROTATION_RANGE = 32.5;
const HALF_ROTATION_RANGE = 32.5 / 2;

interface ProjectProps {
    title: string;
    description: string;
    tech: string[];
    link?: string;
    color: string;
}

export default function Project3DCard({ title, description, tech, link, color }: ProjectProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const xSpring = useSpring(x);
    const ySpring = useSpring(y);

    const transform = useMotionTemplate`rotateX(${xSpring}deg) rotateY(${ySpring}deg)`;

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = (e.clientX - rect.left) * ROTATION_RANGE;
        const mouseY = (e.clientY - rect.top) * ROTATION_RANGE;

        const rX = (mouseY / height - HALF_ROTATION_RANGE) * -1;
        const rY = mouseX / width - HALF_ROTATION_RANGE;

        x.set(rX);
        y.set(rY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                transformStyle: "preserve-3d",
                transform,
            }}
            className="relative h-96 w-full rounded-xl bg-gradient-to-br from-white/10 to-white/0 p-6 md:p-8 border border-white/10 backdrop-blur-md"
        >
            <div
                style={{
                    transform: "translateZ(75px)",
                    transformStyle: "preserve-3d",
                }}
                className="absolute inset-4 grid place-content-center rounded-xl bg-obsidian shadow-lg border border-white/5 p-6"
            >
                <div style={{ transform: "translateZ(50px)" }} className="text-center">
                    <h3 className="text-2xl font-bold font-orbitron text-white mb-2" style={{ textShadow: `0 0 10px ${color}` }}>
                        {title}
                    </h3>
                    <div className="w-12 h-1 bg-white/20 mx-auto my-4 rounded-full" />
                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                        {description}
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center mb-6">
                        {tech.map(t => (
                            <span key={t} className="text-xs font-mono px-2 py-1 rounded bg-white/5 text-white/70 border border-white/5">
                                {t}
                            </span>
                        ))}
                    </div>

                    <div className="flex justify-center gap-4">
                        <a href={link} className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors text-white/60">
                            <Github size={20} />
                        </a>
                        <a href={link} className="p-2 bg-white/5 rounded-full hover:bg-white/10 hover:text-white transition-colors text-white/60">
                            <ExternalLink size={20} />
                        </a>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
