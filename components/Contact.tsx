import React from 'react';
import { Mail, Linkedin, Send } from 'lucide-react';
import { PROFILE } from '../constants';

const Contact: React.FC = () => {
  return (
    <div className="w-full min-h-screen py-12 px-6 md:px-12 flex flex-col items-center justify-center">
        <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
            
            <div className="space-y-8">
                <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tighter">Let's <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Connect.</span></h2>
                <p className="text-xl text-slate-400 font-light leading-relaxed max-w-md">
                    Open for AI research collaborations and senior engineering opportunities.
                </p>

                <div className="space-y-6 pt-8">
                    <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors border border-white/10">
                            <Mail size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">Email</p>
                            <p className="text-xl text-white group-hover:text-primary transition-colors">{PROFILE.email}</p>
                        </div>
                    </a>

                    <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group">
                        <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors border border-white/10">
                            <Linkedin size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-widest font-mono">LinkedIn</p>
                            <p className="text-xl text-white group-hover:text-primary transition-colors">Namrata Harke</p>
                        </div>
                    </a>
                </div>
            </div>

            <form className="bg-slate-900/40 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/5 space-y-6 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                
                <div className="space-y-2 relative">
                    <label className="text-xs text-primary font-mono uppercase tracking-widest">Your Name</label>
                    <input type="text" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-primary focus:outline-none transition-colors" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2 relative">
                    <label className="text-xs text-primary font-mono uppercase tracking-widest">Email Address</label>
                    <input type="email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-primary focus:outline-none transition-colors" placeholder="jane@example.com" />
                </div>
                <div className="space-y-2 relative">
                    <label className="text-xs text-primary font-mono uppercase tracking-widest">Message</label>
                    <textarea rows={4} className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-4 text-white focus:border-primary focus:outline-none transition-colors resize-none" placeholder="Hello..."></textarea>
                </div>
                <button className="w-full py-5 bg-white text-black font-bold text-lg rounded-xl hover:bg-primary hover:text-white transition-all flex items-center justify-center gap-2 mt-4">
                    Send Message <Send size={20} />
                </button>
            </form>

        </div>
    </div>
  );
};

export default Contact;