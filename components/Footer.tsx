'use client'
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Code, Music, BookOpen, Github, Mail, FileText, Sun } from 'lucide-react';

export default function LiquidGlassFooter() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const navItems = [
    { icon: Home, label: 'Home' },
    { icon: Code, label: 'Code' },
    { icon: Music, label: 'Music' },
    { icon: BookOpen, label: 'Books' },
    { icon: Github, label: 'GitHub' },
    { icon: Mail, label: 'Mail' },
    { icon: FileText, label: 'Docs' },
    { icon: Sun, label: 'Theme' },
  ];

  return (
    
      <motion.footer
        className="absolute bottom-5 left-1/2 -translate-x-1/2"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="relative backdrop-blur-xl bg-white/10 rounded-full p-3 shadow-2xl border border-white/20">          
          <div className="relative flex justify-between items-center gap-4 mx-auto">
            {navItems.map((item, index) => {
              const distance = hoveredIndex !== null ? Math.abs(index - hoveredIndex) : null;
              const scale = distance !== null
                ? distance === 0 ? 1.4
                : distance === 1 ? 1.2
                : distance === 2 ? 1.05
                : 1
                : 1;
              const delay = distance !== null ? distance * 0.05 : 0;

              return (
                <motion.button
                  key={index}
                  className="relative flex flex-col items-center justify-center gap-2 p-1 rounded-full transition-colors duration-300 hover:bg-white/10 group cursor-pointer"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  animate={{
                    scale: scale,
                    y: hoveredIndex !== null && distance !== null
                      ? Math.sin(distance * 0.5) * -10 * (1 / (distance + 1))
                      : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                    delay: delay,
                  }}
                >
                  <motion.div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/30 to-purple-500/30 blur-lg"
                    animate={{
                      opacity: distance === 0 ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                  />
                
                    <item.icon 
                      className="w-5 h-5 text-white/80 group-hover:text-white transition-colors relative z-10" 
                    />
                  
                </motion.button>
              );
            })}
          </div>
          </div>
      </motion.footer>
  );
}