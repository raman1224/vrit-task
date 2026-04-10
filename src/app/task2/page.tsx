'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface CardData {
  id: number;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  activeColor: string;
  inactiveColor: string;
  textColor: string;
}

const cardsData: CardData[] = [
  {
    id: 0,
    number: "23",
    title: "Courses powering through right now",
    subtitle: "Active Learning",
    description: "Most active courses this month with highest engagement rates",
    activeColor: "#C33241",
    inactiveColor: "#F9EBEC",
    textColor: "#FFFFFF"
  },
  {
    id: 1,
    number: "05",
    title: "Upcoming Courses",
    subtitle: "Coming Soon",
    description: "New courses launching soon, be the first to enroll",
    activeColor: "#C33241",
    inactiveColor: "#F9EBEC",
    textColor: "#FFFFFF"
  },
  {
    id: 2,
    number: "10",
    title: "Trending Skills",
    subtitle: "In Demand",
    description: "Most in-demand skills for 2024 that employers are looking for",
    activeColor: "#C33241",
    inactiveColor: "#F9EBEC",
    textColor: "#FFFFFF"
  }
];

// Icons for center display
const centerIcons = [
  { name: "Vector", icon: "/Frame (1).png" },
  { name: "Frame", icon: "/like.png" },
  { name: "Group", icon: "/vue.png" },
  { name: "1", icon: "/pen.png"}
];

export default function Task2Page() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8 pb-20 md:pb-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-purple-600 bg-clip-text text-transparent"
          >
            Course Statistics Dashboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 mt-2"
          >
            Click on any card to expand and see detailed information
          </motion.p>
        </div>

        {/* Horizontal Cards Layout */}
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch mx-auto" style={{ maxWidth: "1216px" }}>
          {cardsData.map((card, idx) => {
            const isActive = idx === activeIndex;
            
            return (
              <motion.div
                key={card.id}
                layout
                onClick={() => setActiveIndex(idx)}
                className="relative cursor-pointer overflow-hidden"
                style={{
                  width: isActive ? 592 : 280,
                  height: 461,
                  borderRadius: "32px",
                  backgroundColor: isActive ? card.activeColor : card.inactiveColor,
                }}
                animate={{
                  width: isActive ? 592 : 280,
                  backgroundColor: isActive ? card.activeColor : card.inactiveColor,
                }}
                transition={{
                  type: "spring",
                  stiffness: 400,
                  damping: 35,
                  duration: 0.5
                }}
              >
                
                {/* Active Card Content */}
                {isActive ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className="relative h-full flex flex-col"
                  >
                    {/* Top Right Button */}
                    <div className="absolute top-6 right-6 z-10">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-5 py-2.5 bg-white/20 hover:bg-white/30 rounded-full text-white font-semibold transition-all text-sm"
                      >
                        View all courses →
                      </motion.button>
                    </div>

                    {/* Center Icons Row */}
                    <div className="flex-1 flex flex-col items-center justify-center px-6">
                      {/* Icons Row - Horizontal center */}
                      <motion.div 
                        className="flex flex-row items-center justify-center gap-10 mb-12"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        {centerIcons.map((icon, iconIdx) => (
                          <motion.div
                            key={icon.name}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: iconIdx * 0.1, type: "spring" }}
                            className="relative"
                          >
                            <div className="w-16 h-16 rounded-2xl backdrop-blur-sm flex items-center justify-center ">
  <Image
    src={icon.icon}
    alt={icon.name}
    fill
    className="object-contain"
              />                            </div>
                          </motion.div>
                        ))}
                      </motion.div>

                      {/* Bottom Text Content - Centered vertically */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-center"
                        style={{ width: 442 }}
                      >
                        {/* Big Number */}
<div className="text-7xl font-black text-white mb-3 tracking-tighter">
  {card.number}
  <span className="text-4xl align-top ml-1">+</span>
</div>                        
                        {/* Title */}
                        <h2 className="text-xl font-bold text-white mb-2 leading-tight">
                          {card.title}
                        </h2>
                        
                        {/* Subtitle/Description */}
                        <p className="text-white/80 text-sm leading-relaxed">
                          {card.description}
                        </p>
                        
                        {/* Progress Dots */}
                        <div className="mt-6 flex justify-center gap-2">
                          {cardsData.map((_, dotIdx) => (
                            <motion.button
                              key={dotIdx}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveIndex(dotIdx);
                              }}
                              className={`h-1.5 rounded-full transition-all ${
                                dotIdx === activeIndex ? 'w-6 bg-white' : 'w-1.5 bg-white/40'
                              }`}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </div>
                  </motion.div>
                ) : (
                  /* Inactive Card - Text from BOTTOM to TOP (rotated) */
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative h-full flex items-center justify-center"
                  >
                    {/* Rotated text container - text flows from bottom to top */}
                    <div 
                      className="absolute"
                      style={{
                        transform: "rotate(-90deg)",
                        width: 220,
                      }}
                    >
                      <div className="flex flex-col items-center justify-center text-center gap-3">
                        {/* Number */}
                        <motion.div 
                          className="text-4xl font-black"
                          style={{ color: card.activeColor }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {card.number}
                          <span className="text-4xl align-top ml-1">+</span>
                        </motion.div>
                        
                        {/* Title - visible on inactive */}
                        <div>
                          <h3 
                            className="font-bold text-base"
                            style={{ color: card.activeColor }}
                          >
                            {card.subtitle}
                          </h3>
                          <p 
                            className="text-xs mt-1"
                            style={{ color: card.activeColor + "80" }}
                          >
                            {card.id === 0 && "Active Now"}
                            {card.id === 1 && "Launching Soon"}
                            {card.id === 2 && "Trending"}
                          </p>
                        </div>
                        
                        {/* Small decorative line */}
                        <div 
                          className="w-6 h-0.5 rounded-full"
                          style={{ backgroundColor: card.activeColor + "40" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

       

      </div>
    </div>
  );
}