'use client';

import React from 'react';
import AnimatedFeatureCard from './AnimatedFeatureCard';
import Image from 'next/image';
import { motion } from "framer-motion";

// Card 1 slides - Start with Clarity
const claritySlides = [
  {
    id: 0,
    title: "Clarity Unlocked -- stickers, sips and skills all in one go!",
    mainImage: "/image 2.png",
    floatTopImage: "/wow.png",
    floatBottomImage: "/wow.png",
    bgColor: "#E8232A",
    stepNumber: "01",
  }
];

// Card 2 slides - Learn by Doing (CENTER LAYOUT)
const learningSlides = [
  {
    id: 0,
    title: "Focused faces -- learning mode: ON!",
    mainImage: "/1.png",
    bgColor: "#2563EB",
    stepNumber: "02",
    isCenterLayout: true,
  },
  {
    id: 1,
    title: "Laptops, lesson, and a whole lot of growth!",
    mainImage: "/2.png",
    bgColor: "#2563EB",
    stepNumber: "02",
    isCenterLayout: true,
  }
];

// Floating animation for all images
const floatingAnimation = {
  y: [0, -12, 0],
  transition: {
    duration: 3,
    repeat: Infinity,
    ease: "easeInOut" as const
  }
};

const CARDS = [
  {
    id: 0,
    title: "Start with Clarity",
    subtitle: "Step into a better learning path.",
    desc: "Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth.",
    mainImage: "/group.png",
    bgColor: "#E8232A",
    imageOnRight: false,
  },
  {
    id: 1,
    title: "Learn by Doing",
    subtitle: "Practical skills, real projects.",
    desc: "Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create--leading to true mastery.",
    mainImage: "/Group (2).png",
    bgColor: "#2563EB",
    imageOnRight: true,
  },
  {
    id: 2,
    title: "Get Mentored & Supported",
    subtitle: "You're not learning alone.",
    desc: "Stuck or need feedback? SkillShikshya's community of mentors and learners has your back with live support, interactive discussions, and expert insights. You're never on your own.",
    mainImage: "/Group (1).png",
    bgColor: "#16A34A",
    imageOnRight: false,
  },
  {
    id: 3,
    title: "Achieve & Showcase",
    subtitle: "Build your portfolio, get job-ready.",
    desc: "Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture.",
    mainImage: "/Group (3).png",
    bgColor: "#9333EA",
    imageOnRight: true,
  },
];

// Static Card Component with floating images
function StaticCard({ card, imageOnRight }: { card: typeof CARDS[0], imageOnRight: boolean }) {
  return (
    <div className="w-full max-w-[592px]">
      <div
        className="rounded-[28px] shadow-xl flex items-center overflow-hidden relative"
        style={{
          background: card.bgColor,
          aspectRatio: "592 / 341",
        }}
      >
        {/* LEFT SIDE - Image with floating animation */}
        {!imageOnRight && (
          <div className="relative w-[45%] h-full flex items-center justify-center">
           
            {/* Main image with floating animation */}
            <motion.div
              className="relative"
              style={{ width: 200, height: 260 }}
              animate={floatingAnimation}
            >
              <Image
                src={card.mainImage}
                alt={card.title}
                fill
                className="object-contain"
              />
            </motion.div>

         
          </div>
        )}

        {/* TEXT SECTION */}
        <div className={`flex-1 px-6 ${imageOnRight ? 'order-first' : ''}`}>
          <h1 className="text-lg font-bold text-white mb-2">
            {card.title}
          </h1>
          <h2 className="text-md font-bold text-white mb-2">
            {card.subtitle}
          </h2>
          <p className="text-sm text-white/80">
            {card.desc}
          </p>
        </div>

        {/* RIGHT SIDE - Image with floating animation */}
        {imageOnRight && (
          <div className="relative w-[45%] h-full flex items-center justify-center">
          
            {/* Main image with floating animation */}
            <motion.div
              className="relative"
              style={{ width: 200, height: 260 }}
              animate={floatingAnimation}
            >
              <Image
                src={card.mainImage}
                alt={card.title}
                fill
                className="object-contain"
              />
            </motion.div>

          
          </div>
        )}
      </div>
    </div>
  );
}

export default function FeatureCardsGrid() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 justify-items-center">
      {/* Card 1 - Animated, image on left with floating images */}
      <AnimatedFeatureCard
        card={CARDS[0]}
        slides={claritySlides}
        index={0}
      />

      {/* Card 2 - Animated, image on right, center layout for slides */}
      <AnimatedFeatureCard
        card={CARDS[1]}
        slides={learningSlides}
        index={1}
      />

      {/* Card 3 - Static but with dynamic floating images */}
      <StaticCard card={CARDS[2]} imageOnRight={CARDS[2].imageOnRight} />

      {/* Card 4 - Static but with dynamic floating images */}
      <StaticCard card={CARDS[3]} imageOnRight={CARDS[3].imageOnRight} />
    </div>
  );
}