'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, Play, BarChart3, Users, Zap,  Sparkles,
  Sun, Moon
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/app/providers/ThemeProvider';

const navItems = [
  { href: '/', label: 'Home', icon: Home, description: 'Overview & insights' },
  { href: '/task1', label: 'Task 1', icon: Play, description: 'Interactive challenges' },
  { href: '/task2', label: 'Task 2', icon: BarChart3, description: 'Analytics & metrics' },
  { href: '/dashboard', label: 'Dashboard | Task2', icon: Users, description: 'Team progress' },
];

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden shadow-md"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === 'light' ? 0 : 180 }}
        transition={{ duration: 0.3 }}
      >
        {theme === 'light' ? (
          <Sun size={18} className="text-yellow-500" />
        ) : (
          <Moon size={18} className="text-blue-400" />
        )}
      </motion.div>
    </motion.button>
  );
}

function JokerNav() {
  const pathname = usePathname();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { theme } = useTheme();

  return (
    <div className="relative flex items-center gap-1 bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl rounded-2xl p-1.5 shadow-lg border border-gray-200/50 dark:border-gray-700/50">
      {navItems.map((item, idx) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        
        return (
          <Link
            key={item.href}
            href={item.href}
            onMouseEnter={() => setHoveredIndex(idx)}
            onMouseLeave={() => setHoveredIndex(null)}
            className={`relative px-5 py-2.5 rounded-xl transition-all duration-300 overflow-hidden group ${
              isActive 
                ? 'text-white' 
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activeNav"
                className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl"
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </motion.div>
            )}
            
            {!isActive && hoveredIndex === idx && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 bg-gradient-to-r from-blue-100/50 via-purple-100/50 to-pink-100/50 dark:from-blue-900/30 dark:via-purple-900/30 dark:to-pink-900/30 rounded-xl"
              />
            )}
            
            <div className="relative flex items-center gap-2.5 z-10">
              <Icon size={18} className={`transition-transform duration-300 ${hoveredIndex === idx ? 'scale-110' : ''}`} />
              <span className="font-semibold text-sm tracking-wide">{item.label}</span>
              {isActive && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1"
                >
                  <Sparkles size={12} className="text-yellow-300 fill-yellow-300" />
                </motion.div>
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}

export default function DesktopNav() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else {
        setIsVisible(true);
      }
      
      setIsScrolled(currentScrollY > 20);
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: isVisible ? 0 : -100 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className={`fixed top-0 left-0 right-0 z-50 hidden md:block transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl shadow-lg border-b border-gray-200/50 dark:border-gray-700/50' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="group relative">
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <div className="relative bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-1.5">
                  <Zap size={20} className="text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SkillsJourney
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 hidden xl:block">Step In, Skill Up, Stand Out</p>
              </div>
            </div>
          </Link>

          <JokerNav />

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium shadow-md hover:shadow-lg transition-shadow"
            >
              Get Started
            </motion.button>
          </div>
        </div>
      </div>
      
      <motion.div
        className="h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: '0%' }}
      />
    </motion.nav>
  );
}