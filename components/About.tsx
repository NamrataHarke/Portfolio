import React from 'react';
import { Brain, Code, Cloud, Terminal } from 'lucide-react';
import { SKILLS, PROFILE, RESEARCH_INTERESTS } from '../constants';

const About: React.FC = () => {
  const getIcon = (title: string) => {
    if (title.includes('AI')) return <Brain className="text-primary" size={20} />;
    if (title.includes('Cloud')) return <Cloud className="text-primary" size={20} />;
    if (title.includes('Programming')) return <Code className="text-primary" size={20} />;
    return <Terminal className="text-primary" size={20} />;
  };

  return (
    <div className="w-full min-h-screen py-12 px-6 md:px-12 flex items-center">
        <div className="max-w-7xl w-full mx-auto grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Column: Content */}
            <div className="space-y-8">
                <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">About Me<span className="text-primary">.</span></h2>
                
                <div className="text-lg text-slate-300 leading-relaxed font-light space-y-6 bg-dark/40 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
                    <p>{PROFILE.bio}</p>
                </div>

                <div className="space-y-4">
                    <h3 className="text-xl font-bold text-white flex items-center gap-2"><Brain className="text-primary" size={20} /> Research Interests</h3>
                    <div className="flex flex-wrap gap-2">
                        {RESEARCH_INTERESTS.map((tag, i) => (
                            <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-sm text-slate-300 border border-white/5 hover:border-primary/40 transition-colors">
                                {tag.split(':')[0]}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                     {SKILLS.slice(0, 2).map((cat, idx) => (
                        <div key={idx} className="bg-slate-900/30 border border-white/5 p-4 rounded-xl">
                            <div className="flex items-center gap-3 mb-2 text-white">
                                {getIcon(cat.title)}
                                <h4 className="font-bold text-sm">{cat.title}</h4>
                            </div>
                            <div className="text-xs text-slate-400 leading-relaxed">
                                {cat.skills.join(', ')}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Visual Balance (The 3D background sits here) */}
            <div className="hidden lg:flex flex-col justify-center items-end opacity-80 pointer-events-none">
               {/* 
                  The 3D background engine in App.tsx shifts the sphere to this side 
                  when 'about' is active. We can leave this empty or add floating stats.
               */}
               <div className="space-y-6 text-right">
                  {SKILLS.slice(2).map((cat, idx) => (
                        <div key={idx} className="bg-slate-900/30 border border-white/5 p-4 rounded-xl backdrop-blur-md max-w-xs ml-auto">
                            <div className="flex items-center justify-end gap-3 mb-2 text-white">
                                <h4 className="font-bold text-sm">{cat.title}</h4>
                                {getIcon(cat.title)}
                            </div>
                            <div className="text-xs text-slate-400 leading-relaxed">
                                {cat.skills.join(', ')}
                            </div>
                        </div>
                    ))}
               </div>
            </div>
        </div>
    </div>
  );
};

export default About;