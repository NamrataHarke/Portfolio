import React from 'react';
import { Github, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../constants';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  return (
    <div className="w-full min-h-screen py-20 px-6 md:px-12 flex flex-col">
        <div className="max-w-7xl w-full mx-auto">
            <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h2 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight">Work<span className="text-primary">.</span></h2>
                    <p className="text-slate-400 text-lg">Selected research and software engineering projects.</p>
                </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 pb-12">
                {PROJECTS.map((project, idx) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="group bg-slate-900/40 border border-white/5 rounded-2xl overflow-hidden hover:bg-slate-900/60 transition-all hover:border-primary/30 hover:shadow-2xl hover:shadow-primary/5 flex flex-col"
                    >
                        <div className="aspect-[16/9] w-full overflow-hidden relative">
                            <div className="absolute inset-0 bg-dark/10 group-hover:bg-transparent transition-colors z-10"></div>
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            
                            <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                                <a href="#" className="p-2 bg-dark/80 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors"><ArrowUpRight size={18} /></a>
                            </div>
                        </div>
                        
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-center mb-3">
                                <span className="text-primary font-mono text-xs uppercase tracking-widest bg-primary/10 px-2 py-1 rounded">{project.category}</span>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-glow transition-colors">{project.title}</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 line-clamp-2 flex-1">{project.description}</p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {project.tags.slice(0, 4).map(tag => (
                                    <span key={tag} className="text-xs text-slate-500 font-mono bg-white/5 px-2 py-1 rounded">#{tag}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
  );
};

export default Projects;