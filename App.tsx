import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  // Global 3D Neural Network Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Create a mesh of particles
    const particles: { x: number; y: number; z: number; size: number; baseX: number; baseY: number; baseZ: number; speed: number }[] = [];
    const numParticles = 100;
    
    // Initialize 3D Cloud Sphere
    for (let i = 0; i < numParticles; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos((Math.random() * 2) - 1);
        const r = 300 + Math.random() * 250; // Radius spread

        particles.push({
            x: 0,
            y: 0,
            z: 0,
            baseX: r * Math.sin(phi) * Math.cos(theta),
            baseY: r * Math.sin(phi) * Math.sin(theta),
            baseZ: r * Math.cos(phi),
            size: Math.random() * 2 + 0.5,
            speed: Math.random() * 0.0005 + 0.0002
        });
    }

    let angleY = 0;
    let angleX = 0;
    let animId: number;
    
    // Target position for the 3D cloud based on active tab
    let targetCX = width / 2;
    let targetCY = height / 2;
    let currentCX = width / 2;
    let currentCY = height / 2;

    const animate = () => {
        ctx.fillStyle = '#020617'; // Dark background
        ctx.fillRect(0, 0, width, height);
        
        angleY += 0.001; // Constant rotation
        angleX += 0.0005;
        
        // Smoothly interpolate current center to target center (Camera movement simulation)
        const ease = 0.04;
        currentCX += (targetCX - currentCX) * ease;
        currentCY += (targetCY - currentCY) * ease;

        const focalLength = 400;

        // Update and Project Particles
        particles.forEach(p => {
            // Rotate around Y axis
            let x = p.baseX * Math.cos(angleY) - p.baseZ * Math.sin(angleY);
            let z = p.baseX * Math.sin(angleY) + p.baseZ * Math.cos(angleY);
            
            // Rotate around X axis
            let y = p.baseY * Math.cos(angleX) - z * Math.sin(angleX);
            z = p.baseY * Math.sin(angleX) + z * Math.cos(angleX);

            // Perspective Projection
            // Only draw if in front of camera (z > -focalLength)
            if (z + focalLength > 0) {
                const scale = focalLength / (focalLength + z);
                p.x = currentCX + x * scale;
                p.y = currentCY + y * scale;

                const alpha = Math.max(0, Math.min(0.8, (z + 200) / 500));
                
                // Draw Node
                ctx.beginPath();
                const radius = Math.max(0, p.size * scale);
                ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(59, 130, 246, ${alpha})`; // Blue nodes
                ctx.fill();

                // Draw Neural Connections
                // Find close particles to connect to
                particles.forEach(p2 => {
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    
                    // Connect if close enough and both are visible/scaled reasonably
                    if (dist < 100 && scale > 0.5) {
                         ctx.beginPath();
                         // Opacity based on distance and depth
                         const lineAlpha = (1 - dist / 100) * alpha * 0.15; 
                         ctx.strokeStyle = `rgba(96, 165, 250, ${lineAlpha})`;
                         ctx.lineWidth = 0.5;
                         ctx.moveTo(p.x, p.y);
                         ctx.lineTo(p2.x, p2.y);
                         ctx.stroke();
                    }
                });
            }
        });

        animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);

    const handleResize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    // Update target center based on active tab to create "shifting focus" effect
    const updateTarget = () => {
        if (width < 768) {
            // Mobile: Always center
            targetCX = width / 2;
            targetCY = height / 2;
        } else {
            // Desktop: Shift 3D mesh to side to allow content to breathe
            switch (activeTab) {
                case 'home':
                    targetCX = width / 2;
                    targetCY = height / 2;
                    break;
                case 'about':
                    targetCX = width * 0.8; // Move mesh to right
                    break;
                case 'projects':
                    targetCX = width / 2; // Center, background for grid
                    break;
                case 'experience':
                    targetCX = width * 0.85; // Move mesh to right
                    break;
                case 'contact':
                    targetCX = width * 0.2; // Move mesh to left
                    break;
                default:
                    targetCX = width / 2;
            }
        }
    };

    updateTarget();
    window.addEventListener('resize', updateTarget);

    return () => {
        window.removeEventListener('resize', handleResize);
        window.removeEventListener('resize', updateTarget);
        cancelAnimationFrame(animId);
    };
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'about': return <About />;
      case 'projects': return <Projects />;
      case 'experience': return <Experience />;
      case 'contact': return <Contact />;
      default: return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="bg-dark min-h-screen text-slate-200 font-sans overflow-x-hidden relative selection:bg-primary/30">
      <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />
      
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="relative z-10 w-full min-h-screen md:pl-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full min-h-screen"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;