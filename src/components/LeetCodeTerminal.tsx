"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Terminal, CheckCircle, Code } from "lucide-react";

export default function LeetCodeTerminal() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.5 });
    const [lines, setLines] = useState<string[]>([]);

    const codeSnippet = [
        "> connecting to leetcode_api...",
        "> fetching user_data --user='shrirang'",
        "> success: 200 OK",
        "> analyzing_performance...",
        "> problems_solved: [500+]",
        "> rank: top 10%",
        "> skills: [Arrays, DP, Graphs, SQL]",
        "> status: READY_TO_DEPLOY"
    ];

    useEffect(() => {
        if (isInView) {
            let currentLine = 0;
            const interval = setInterval(() => {
                if (currentLine < codeSnippet.length) {
                    setLines((prev) => [...prev, codeSnippet[currentLine]]);
                    currentLine++;
                } else {
                    clearInterval(interval);
                }
            }, 500);
            return () => clearInterval(interval);
        }
    }, [isInView]);

    return (
        <section className="py-20 px-4 bg-black/40">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* Text Side */}
                <div className="space-y-6">
                    <div className="flex items-center gap-3 text-electric-amber mb-2">
                        <Code className="animate-pulse" />
                        <span className="font-mono text-sm tracking-widest">ALGORITHMIC MASTERY</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white text-glow">
                        DSA <br /><span className="text-cyber-blue">PROFICIENCY</span>
                    </h2>
                    <p className="text-gray-400 leading-relaxed">
                        Solved over 500 problems across various platforms.
                        Consistent practice in Data Structures and Algorithms ensures optimized and scalable code for every project.
                    </p>
                    <div className="flex gap-4 pt-4">
                        <div className="flex items-center gap-2 text-white/80">
                            <CheckCircle className="text-green-400 w-5 h-5" />
                            <span>Optimization</span>
                        </div>
                        <div className="flex items-center gap-2 text-white/80">
                            <CheckCircle className="text-green-400 w-5 h-5" />
                            <span>Scalability</span>
                        </div>
                    </div>
                </div>

                {/* Terminal Side */}
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.5 }}
                    className="w-full h-[350px] bg-obsidian border border-gray-800 rounded-lg shadow-2xl overflow-hidden font-mono text-sm relative"
                >
                    {/* Terminal Header */}
                    <div className="bg-gray-900 px-4 py-2 flex items-center gap-2 border-b border-gray-800">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                        <span className="ml-2 text-xs text-gray-500 flex items-center gap-1">
                            <Terminal size={12} /> bash — 80x24
                        </span>
                    </div>

                    {/* Terminal Body */}
                    <div className="p-4 text-green-400 space-y-2">
                        {lines.map((line, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex"
                            >
                                <span className="mr-2 text-gray-500">$</span>
                                <span>{line}</span>
                            </motion.div>
                        ))}
                    </div>

                    {/* Scanline Effect */}
                    <div className="absolute inset-0 bg-repeat-y opacity-5 pointer-events-none"
                        style={{
                            backgroundImage: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
                            backgroundSize: '100% 2px, 3px 100%'
                        }}
                    />
                </motion.div>
            </div>
        </section>
    );
}
