'use client'

import React from 'react';
import { motion } from 'framer-motion';
import { Home, Code, BookOpen, Mail, FileText, InfoIcon } from 'lucide-react';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './ui/hover-card';
import HoverCards from './HoverCards';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LiquidGlassFooter() {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);
  const pathname = usePathname();

  const navItems = [
    { icon: Home, label: 'Home', link: '/' },
    { icon: InfoIcon, label: 'About', link: '/about' },
    { icon: Code, label: 'Code', link: '/works' },
    { icon: BookOpen, label: 'Books', link: '/blogs' },
    { icon: Mail, label: 'Mail' },
    { icon: FileText, label: 'Docs', link: '/resume' },
  ];

  const isActive = (link?: string) => {
    if (!link) return false;
    return pathname === link;
  };

  return (
    <motion.footer
      className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[calc(30%-4rem)]"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="relative backdrop-blur-xl bg-white/10 rounded-full p-2 shadow-2xl border border-white/20">          
        <div className="relative flex justify-between items-center gap-4 mx-auto p-2">
          {navItems.map((item, index) => {
            const distance = hoveredIndex !== null ? Math.abs(index - hoveredIndex) : null;
            const scale = distance !== null
              ? distance === 0 ? 1.4
              : distance === 1 ? 1.2
              : distance === 2 ? 1.05
              : 1
              : 1;
            const delay = distance !== null ? distance * 0.05 : 0;
            const active = isActive(item.link);

            return (
              <HoverCard key={index}>
                <HoverCardTrigger asChild>
                  <motion.div
                    className="group relative cursor-pointer"
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    animate={{ scale }}
                    transition={{ duration: 0.2, delay }}
                  >
                    {active && (
                      <motion.div
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full mt-2"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    )}
                    
                    {item.link ? (
                      <Link href={item.link}>
                        <item.icon 
                          className={`w-5 h-5 transition-colors relative z-10 ${
                            active 
                              ? 'text-white' 
                              : 'text-white/80 group-hover:text-white'
                          }`} 
                        />
                      </Link>
                    ) : (
                      <item.icon className="w-5 h-5 text-white/80 group-hover:text-white transition-colors relative z-10" />
                    )}
                  </motion.div>
                </HoverCardTrigger>
                {item.label.toLowerCase() !== 'home' && (
                  <HoverCardContent className="m-4 backdrop-blur-xl bg-white/10 rounded-3xl p-2 shadow-2xl border border-white/20 w-52">
                    <HoverCards item={item.label} />
                  </HoverCardContent>
                )}
              </HoverCard>
            );
          })}
        </div>
      </div>
    </motion.footer>
  );
}