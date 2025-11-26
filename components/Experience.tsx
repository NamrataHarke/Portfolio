import React from 'react';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '../constants';
import { motion } from 'framer-motion';

const Experience: React.FC = () => {
  return (
    <div className="w-full min-h-screen py-20 px-6 md:px-12 flex flex-col">
      <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-16">
         
         {/* Experience Column */}
         <div>
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-12 tracking-tight">Experience<span className="text-primary">.</span></h2>
            
            <div className="relative border-l border-white/10 pl-8 ml-3 space-y-12">
                {EXPERIENCE.map((exp, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="relative"
                    >
                        <span className="absolute -left-[37px] top-2 w-4 h-4 rounded-full bg-dark border-2 border-primary shadow-[0_0_10px_rgba(59,130,246,0.5)]"></span>
                        <span className="text-xs font-mono text-primary mb-1 block">{exp.period}</span>
                        <h4 className="text-xl font-bold text-white">{exp.role}</h4>
                        <p className="text-slate-400 mb-4 font-light">{exp.company}</p>
                        <ul className="space-y-2">
                            {exp.description.map((desc, i) => (
                                <li key={i} className="text-sm text-slate-500 leading-relaxed flex items-start gap-2">
                                    <span className="mt-1.5 w-1 h-1 bg-slate-700 rounded-full flex-shrink-0"></span>
                                    {desc}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                ))}
            </div>
         </div>

         {/* Education & Certs Column */}
         <div className="space-y-16 lg:pt-24">
            <div className="bg-slate-900/30 border border-white/5 p-8 rounded-2xl backdrop-blur-sm">
                <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-primary"></span>
                    Education
                </h3>
                <div className="space-y-8">
                    {EDUCATION.map((edu, idx) => (
                        <div key={idx} className="relative">
                            <h4 className="text-lg font-bold text-white">{edu.degree}</h4>
                            <p className="text-primary">{edu.institution}</p>
                            <span className="text-xs text-slate-500 font-mono mt-1 block">{edu.details}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-primary"></span>
                    Certifications
                </h3>
                <div className="flex flex-wrap gap-3">
                    {CERTIFICATIONS.map((cert, idx) => (
                        <span key={idx} className="px-4 py-2 bg-slate-900/30 border border-white/5 rounded-lg text-sm text-slate-300 hover:text-white hover:border-primary/30 transition-colors cursor-default">
                            {cert.name}
                        </span>
                    ))}
                </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Experience;