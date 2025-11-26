import React, { useState } from 'react';
import { Menu, X, Home, User, Code, Briefcase, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface NavbarProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'projects', label: 'Work', icon: Code },
    { id: 'experience', label: 'Exp', icon: Briefcase },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <>
      {/* Desktop Vertical Sidebar */}
      <motion.nav
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 bottom-0 z-50 flex flex-col justify-center pointer-events-none hidden md:flex w-24"
      >
        <div className="pointer-events-auto bg-slate-900/40 backdrop-blur-xl border-r border-white/10 h-full flex flex-col items-center justify-center gap-8 py-8 shadow-2xl">
            <div className="absolute top-8 text-xl font-bold text-white tracking-tighter">
                NH<span className="text-primary">.</span>
            </div>

            <div className="flex flex-col gap-6">
                {navItems.map((item) => {
                    const isActive = activeTab === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            className="group relative flex items-center justify-center w-12 h-12"
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="nav-pill-vertical"
                                    className="absolute inset-0 bg-primary/20 border border-primary/50 rounded-xl"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <div className={`relative z-10 transition-colors duration-300 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-200'}`}>
                                <item.icon size={20} />
                            </div>
                            
                            {/* Tooltip */}
                            <div className="absolute left-14 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10 pointer-events-none">
                                {item.label}
                            </div>
                        </button>
                    )
                })}
            </div>

            <div className="absolute bottom-8 w-px h-12 bg-gradient-to-b from-transparent via-slate-700 to-transparent"></div>
        </div>
      </motion.nav>

      {/* Mobile Header */}
      <div className="fixed top-0 left-0 right-0 z-50 p-6 flex justify-between items-center md:hidden bg-gradient-to-b from-dark to-transparent pointer-events-none">
          <span className="text-xl font-bold text-white pointer-events-auto">NH<span className="text-primary">.</span></span>
          <button onClick={() => setIsMobileMenuOpen(true)} className="text-white pointer-events-auto bg-slate-900/50 p-2 rounded-full backdrop-blur-md border border-white/10">
              <Menu size={24} />
          </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-dark/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-white p-2 rounded-full border border-white/10"
            >
              <X size={24} />
            </button>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                }}
                className={`text-3xl font-bold ${activeTab === item.id ? 'text-primary' : 'text-white'} hover:scale-110 transition-transform`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;