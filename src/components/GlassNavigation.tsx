"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Terminal, Cpu, User } from "lucide-react";
import clsx from "clsx";

const navItems = [
    { name: "Home", href: "#hero", icon: Terminal },
    { name: "Experience", href: "#experience", icon: Cpu },
    { name: "Projects", href: "#projects", icon: Code2 },
    { name: "About", href: "#about", icon: User },
];

export default function GlassNavigation() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={clsx(
                "fixed top-0 left-0 right-0 z-50 flex justify-center items-center py-4 transition-all duration-300",
                scrolled ? "py-2" : "py-6"
            )}
        >
            <div
                className={clsx(
                    "glass-panel rounded-full px-6 py-3 flex items-center gap-8 duration-300 border border-white/10",
                    scrolled ? "bg-black/60 shadow-lg backdrop-blur-md" : "bg-transparent border-transparent"
                )}
            >
                {navItems.map((item) => (
                    <a
                        key={item.name}
                        href={item.href}
                        className="group relative flex items-center gap-2 text-sm font-michroma text-gray-400 hover:text-electric-amber transition-colors duration-300"
                    >
                        <item.icon className="w-4 h-4 group-hover:text-cyber-blue transition-colors duration-300" />
                        <span className="relative">
                            {item.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-electric-amber group-hover:w-full transition-all duration-300" />
                        </span>
                    </a>
                ))}
            </div>
        </motion.nav>
    );
}
