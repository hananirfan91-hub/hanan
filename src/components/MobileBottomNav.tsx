import React from 'react';
import { motion } from 'motion/react';
import { Home, User, LayoutGrid, Cpu, Mail } from 'lucide-react';
import { PageId } from '../types';
import { PROJECTS } from '../data/portfolioData';

interface MobileBottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentPage,
  onNavigate,
}) => {
  const items: {
    id: PageId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'about', label: 'About', icon: User },
    { id: 'projects', label: 'Projects', icon: LayoutGrid, badge: PROJECTS.length },
    { id: 'skills', label: 'Skills', icon: Cpu },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 safe-bottom bg-[#07060d]/96 border-t border-[#382c54] shadow-[0_-10px_32px_rgba(8,13,24,0.8)]"
    >
      <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <a
              key={item.id}
              href={item.id === 'home' ? '/' : `/${item.id}`}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
                  return;
                }
                e.preventDefault();
                onNavigate(item.id);
              }}
              aria-current={isActive ? 'page' : undefined}
              id={`mobile-bottom-nav-${item.id}`}
              className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer select-none ${
                isActive ? 'text-[#c9a65e]' : 'text-[#a8a2c2] hover:text-[#f6f4fc]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-bottom-active-bar"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute top-0 w-9 h-[2.5px] rounded-full bg-[#c9a65e] shadow-[0_0_12px_rgba(201,166,94,0.5)]"
                />
              )}

              <div className="relative flex items-center justify-center">
                <Icon className="w-5 h-5" />
                {typeof item.badge === 'number' && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#c9a65e] text-[#07060d] text-[9px] font-mono font-bold flex items-center justify-center leading-none shadow-[0_0_10px_rgba(201,166,94,0.4)]">
                    {item.badge}
                  </span>
                )}
              </div>

              <span className="text-[10px] font-medium tracking-tight leading-none">
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
};
