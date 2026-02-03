"use client";

import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend } from "recharts";

const data = [
    { subject: 'React/Next.js', A: 90, fullMark: 100 },
    { subject: 'Node.js', A: 85, fullMark: 100 },
    { subject: 'SQL/NoSQL', A: 80, fullMark: 100 },
    { subject: 'Three.js', A: 65, fullMark: 100 },
    { subject: 'DevOps', A: 70, fullMark: 100 },
    { subject: 'SAP', A: 85, fullMark: 100 },
];

export default function SkillRadar() {
    return (
        <section className="py-20 px-4">
            <h2 className="text-4xl md:text-5xl font-orbitron font-bold text-center text-white mb-12 text-glow">
                SKILL <span className="text-electric-amber">MATRIX</span>
            </h2>

            <div className="max-w-4xl mx-auto h-[400px] w-full bg-glass-panel rounded-2xl border border-white/5 p-4">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid stroke="rgba(255, 255, 255, 0.1)" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: 'white', fontSize: 12, fontFamily: 'var(--font-mono)' }} />
                        <Radar
                            name="Proficiency"
                            dataKey="A"
                            stroke="#00F0FF"
                            strokeWidth={2}
                            fill="#00F0FF"
                            fillOpacity={0.3}
                        />
                        <Legend />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}
