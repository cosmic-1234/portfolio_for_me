"use client";

import Project3DCard from "./Project3DCard";

const projects = [
    {
        title: "Staffing Up AI",
        description: "AI-powered recruitment platform automating candidate screening and matching processes.",
        tech: ["Next.js", "OpenAI API", "PostgreSQL"],
        color: "#FFBF00" // Electric Amber
    },
    {
        title: "ERP System",
        description: "Enterprise Resource Planning solution for manufacturing units with real-time inventory tracking.",
        tech: ["React", "Node.js", "MongoDB"],
        color: "#00F0FF" // Cyber Blue
    },
    {
        title: "Portfolio 2077",
        description: "This very website! A futuristic portfolio showcasing advanced animations and 3D integration.",
        tech: ["Next.js", "Three.js", "Tailwind"],
        color: "#FF0055" // Neon Red
    }
];

export default function ProjectGallery() {
    return (
        <section id="projects" className="py-24 px-4 bg-gradient-to-b from-obsidian to-black">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center text-white mb-16 text-glow">
                PROJECT <span className="text-cyber-blue">HOLO-DECK</span>
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {projects.map((p, i) => (
                    <div key={i} className="flex justify-center">
                        <Project3DCard {...p} />
                    </div>
                ))}
            </div>
        </section>
    );
}
