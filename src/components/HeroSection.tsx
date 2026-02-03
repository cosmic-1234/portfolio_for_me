"use client";

import { motion } from "framer-motion";
import { Typewriter } from 'react-simple-typewriter';
import GravityOrb from "./GravityOrb";

export default function HeroSection() {
    return (
        <section id="hero" className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center text-center">

            {/* 3D Background */}
            <div className="absolute inset-0 z-0 opacity-60">
                <GravityOrb />
            </div>

            {/* Content */}
            <div className="z-10 px-4 md:px-0">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-electric-amber font-michroma tracking-widest text-lg md:text-xl mb-4 uppercase"
                >
                    System Online
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-5xl md:text-8xl font-orbitron font-bold text-white mb-6 text-glow"
                >
                    SHRIRANG <br className="hidden md:block" /> WANIKAR
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="text-xl md:text-3xl font-light text-cyber-blue font-mono h-12"
                >
                    <span>I am a </span>
                    <span className="font-bold">
                        <Typewriter
                            words={['MERN Stack Developer', 'MBA Candidate @ IIM Bodh Gaya', 'SAP Consultant', 'Tech Enthusiast']}
                            loop={0}
                            cursor
                            cursorStyle='_'
                            typeSpeed={70}
                            deleteSpeed={50}
                            delaySpeed={1000}
                        />
                    </span>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="mt-12 flex gap-6 justify-center"
                >
                    <a href="#projects" className="px-8 py-3 bg-electric-amber text-black font-michroma text-sm font-bold uppercase tracking-wider hover:bg-white hover:shadow-[0_0_20px_rgba(255,191,0,0.8)] transition-all duration-300 clip-path-slant">
                        View Projects
                    </a>
                    <a href="#contact" className="px-8 py-3 border border-cyber-blue text-cyber-blue font-michroma text-sm font-bold uppercase tracking-wider hover:bg-cyber-blue/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-all duration-300">
                        Contact Me
                    </a>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
            >
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
                    <div className="w-1 h-2 bg-electric-amber rounded-full" />
                </div>
            </motion.div>
        </section>
    );
}
