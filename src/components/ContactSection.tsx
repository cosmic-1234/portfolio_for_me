"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Github, Send } from "lucide-react";

export default function ContactSection() {
    return (
        <section id="contact" className="py-20 px-4 relative">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[10%] w-72 h-72 bg-cyber-blue/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] left-[10%] w-96 h-96 bg-electric-amber/5 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-4xl mx-auto text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-white mb-6 text-glow">
                        INITIATE <span className="text-electric-amber">COMMUNICATION</span>
                    </h2>
                    <p className="text-gray-400 mb-12 max-w-xl mx-auto">
                        Ready to deploy your next big project? Connecting with me is just one packet away.
                        Available for freelance projects and full-time opportunities.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <a
                        href="mailto:shrirangswanikar@gmail.com"
                        className="group p-6 glass-panel rounded-xl hover:bg-white/5 transition-all duration-300 flex flex-col items-center gap-4 border border-white/10 hover:border-electric-amber/50"
                    >
                        <div className="p-4 bg-white/5 rounded-full group-hover:bg-electric-amber/20 group-hover:text-electric-amber transition-colors">
                            <Mail size={32} />
                        </div>
                        <h3 className="font-michroma text-lg">Email Protocol</h3>
                        <span className="text-sm text-gray-500 font-mono">shrirangswanikar@gmail.com</span>
                    </a>

                    <a
                        href="https://www.linkedin.com/in/shrirang-wanikar-343066211/"
                        target="_blank"
                        rel="noreferrer"
                        className="group p-6 glass-panel rounded-xl hover:bg-white/5 transition-all duration-300 flex flex-col items-center gap-4 border border-white/10 hover:border-cyber-blue/50"
                    >
                        <div className="p-4 bg-white/5 rounded-full group-hover:bg-cyber-blue/20 group-hover:text-cyber-blue transition-colors">
                            <Linkedin size={32} />
                        </div>
                        <h3 className="font-michroma text-lg">Neural Network</h3>
                        <span className="text-sm text-gray-500 font-mono">/in/shrirang-wanikar</span>
                    </a>

                    <a
                        href="https://github.com/cosmic-1234"
                        target="_blank"
                        rel="noreferrer"
                        className="group p-6 glass-panel rounded-xl hover:bg-white/5 transition-all duration-300 flex flex-col items-center gap-4 border border-white/10 hover:border-purple-500/50"
                    >
                        <div className="p-4 bg-white/5 rounded-full group-hover:bg-purple-500/20 group-hover:text-purple-500 transition-colors">
                            <Github size={32} />
                        </div>
                        <h3 className="font-michroma text-lg">Codebase</h3>
                        <span className="text-sm text-gray-500 font-mono">@shrirang</span>
                    </a>
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-16"
                >
                    <a
                        href="mailto:shrirangswanikar@gmail.com"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-electric-amber to-orange-500 text-black font-bold font-michroma rounded-full hover:shadow-[0_0_30px_rgba(255,191,0,0.6)] transition-all duration-300 transform hover:scale-105"
                    >
                        <Send size={18} />
                        DEPLOY A MESSAGE
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
