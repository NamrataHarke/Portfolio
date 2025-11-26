import React from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../constants';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

interface HeroProps {
    setActiveTab: (tab: string) => void;
}

const Hero: React.FC<HeroProps> = ({ setActiveTab }) => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center relative px-6 overflow-hidden">
      
      <div className="text-center z-10 max-w-5xl mx-auto">
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 inline-block"
        >
            <div className="px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs md:text-sm font-mono tracking-widest uppercase">
                AI Researcher & Software Developer
            </div>
        </motion.div>

        <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white mb-6 tracking-tighter"
        >
            Namrata <br className="hidden md:block lg:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40">Harke</span>
            <span className="text-primary">.</span>
        </motion.h1>

        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-400 text-lg md:text-2xl max-w-2xl mx-auto leading-relaxed mb-12 font-light"
        >
            {PROFILE.tagline}
        </motion.p>

        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-5 justify-center items-center"
        >
            <button 
                onClick={() => setActiveTab('projects')}
                className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden hover:scale-105 transition-transform shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)]"
            >
                <span className="relative z-10 flex items-center gap-2">View Work <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform"/></span>
            </button>
            <button 
                onClick={() => setActiveTab('about')}
                className="px-8 py-4 border border-white/10 text-white font-medium text-lg rounded-full hover:bg-white/5 transition-colors backdrop-blur-md"
            >
                About Me
            </button>
        </motion.div>

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 flex gap-8 justify-center items-center"
        >
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white hover:scale-110 transition-all"><Linkedin size={28} /></a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white hover:scale-110 transition-all"><Github size={28} /></a>
            <a href={`mailto:${PROFILE.email}`} className="text-slate-500 hover:text-white hover:scale-110 transition-all"><Mail size={28} /></a>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;