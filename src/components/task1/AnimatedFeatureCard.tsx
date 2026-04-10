'use client';

import React, { useState, useCallback, useRef, useEffect } from 'react';
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface SlideContent {
  id: number;
  title: string;
  subtitle?: string;
  description?: string;
  mainImage: string;
  floatTopImage?: string;
  floatBottomImage?: string;
  bgColor: string;
  isCenterLayout?: boolean;
}

interface AnimatedFeatureCardProps {
  card: {
    id: number;
    title: string;
    subtitle?: string;
    desc: string;
    mainImage: string;
    bgColor: string;
        floatTopImage?: string;  // Add this
    floatBottomImage?: string;  // Add this

    imageOnRight?: boolean;
  };
  slides: SlideContent[];
  index: number;
}

export default function AnimatedFeatureCard({ card, slides, index }: AnimatedFeatureCardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right'>('right');
  const [isHovered, setIsHovered] = useState(false);
  const [showArrows, setShowArrows] = useState(false);

  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isAnimatedCard = card.id === 0 || card.id === 1;
  const currentContent = isHovered ? slides[currentSlide] : null;

  const nextSlide = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection('right');
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const prevSlide = useCallback((e?: React.MouseEvent) => {
    e?.stopPropagation();
    setDirection('left');
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleMouseEnter = () => {
    if (!isAnimatedCard) return;
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsHovered(true);
    setShowArrows(true);
    setCurrentSlide(0);
  };

  const handleMouseLeave = () => {
    if (!isAnimatedCard) return;
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
      setShowArrows(false);
      setCurrentSlide(0);
    }, 100);
  };

  useEffect(() => {
    if (!isHovered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'ArrowRight') nextSlide();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isHovered, prevSlide, nextSlide]);

  const slideVariants = {
    enter: (dir: string) => ({
      x: dir === 'right' ? 400 : -400,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.2 }
      }
    },
    exit: (dir: string) => ({
      x: dir === 'right' ? -400 : 400,
      opacity: 0,
      scale: 0.95,
      transition: { duration: 0.2 }
    }),
  };

  const floatingAnimation = {
    y: [0, -12, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  const floatingTopAnimation = {
    y: [0, -5, 0],
    transition: {
      duration: 2.5,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  const floatingBottomAnimation = {
    y: [0, 5, 0],
    transition: {
      duration: 2.8,
      repeat: Infinity,
      ease: "easeInOut" as const
    }
  };

  // Check if this card should have image on right (id 1 and 3)
  const imageOnRight = card.imageOnRight || false;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[592px] mx-auto"
      style={{ cursor: isAnimatedCard ? 'pointer' : 'default' }}
    >
      <div
        className="relative w-full rounded-[28px] overflow-hidden shadow-xl"
        style={{
          background: isHovered && currentContent ? currentContent.bgColor : card.bgColor,
          aspectRatio: "592 / 341",
        }}
      >
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={isHovered ? currentSlide : 'default'}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            className="relative w-full h-full"
          >
            {/* HOVER SLIDE */}
            {isHovered && currentContent ? (
              currentContent.isCenterLayout ? (
                // CENTER LAYOUT for Card 2 slides
                <div className="flex flex-col items-center justify-center w-full h-full px-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-4">
                    {currentContent.title}
                  </h3>
                  <motion.div
                    className="relative w-48 h-48"
                    animate={floatingAnimation}
                  >
                    <Image
                      src={currentContent.mainImage}
                      alt={currentContent.title}
                      fill
                      className="object-contain"
                    />
                  </motion.div>
                
                </div>
              ) : (
                // NORMAL LAYOUT with image left/right based on card
                <div className="flex w-full h-full items-center">
                  {/* LEFT SIDE - Image */}
                  {!imageOnRight && (
                    <div className="relative w-[45%] h-full flex items-center justify-center">
                      {currentContent.floatTopImage && (
                        <motion.div
                          className="absolute z-10 top-6 -left-3"
                          animate={floatingTopAnimation}
                        >
                          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white bg-white shadow-lg">
                            <Image src={currentContent.floatTopImage} alt="" width={56} height={56} className="object-cover w-full h-full" />
                          </div>
                        </motion.div>
                      )}

                      <motion.div
                        className="relative"
                        style={{ width: 200, height: 260 }}
                        animate={floatingAnimation}
                      >
                        <Image
                          src={currentContent.mainImage}
                          alt={currentContent.title}
                          fill
                          className="object-contain"
                        />
                      </motion.div>

                      {currentContent.floatBottomImage && (
                        <motion.div
                          className="absolute z-10 bottom-6 -left-3"
                          animate={floatingBottomAnimation}
                        >
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white bg-white shadow-lg">
                            <Image src={currentContent.floatBottomImage} alt="" width={48} height={48} className="object-cover w-full h-full" />
                          </div>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* RIGHT SIDE - Text */}
                  <div className="flex flex-col justify-center flex-1 px-6">
                   
                    <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                      {currentContent.title}
                    </h3>
                    {currentContent.description && (
                      <p className="text-sm text-white/80">
                        {currentContent.description}
                      </p>
                    )}
                  </div>

                  {/* RIGHT SIDE - Image (for cards with imageOnRight) */}
                  {imageOnRight && (
                    <div className="relative w-[45%] h-full flex items-center justify-center">
                      {currentContent.floatTopImage && (
                        <motion.div
                          className="absolute z-10 top-6 -right-3"
                          animate={floatingTopAnimation}
                        >
                          <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white bg-white shadow-lg">
                            <Image src={currentContent.floatTopImage} alt="" width={56} height={56} className="object-cover w-full h-full" />
                          </div>
                        </motion.div>
                      )}

                      <motion.div
                        className="relative"
                        style={{ width: 200, height: 260 }}
                        animate={floatingAnimation}
                      >
                        <Image
                          src={currentContent.mainImage}
                          alt={currentContent.title}
                          fill
                          className="object-contain"
                        />
                      </motion.div>

                      {currentContent.floatBottomImage && (
                        <motion.div
                          className="absolute z-10 bottom-6 -right-3"
                          animate={floatingBottomAnimation}
                        >
                          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white bg-white shadow-lg">
                            <Image src={currentContent.floatBottomImage} alt="" width={48} height={48} className="object-cover w-full h-full" />
                          </div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              )
            ) : (
<div className="flex w-full h-full items-center">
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

  {/* RIGHT SIDE - Text */}
  <div className="flex flex-col justify-center flex-1 px-6">
    <h1 className="text-lg font-bold text-white mb-2">
      {card.title}
    </h1>
    {card.subtitle && (
      <h2 className="text-md font-bold text-white mb-2">
        {card.subtitle}
      </h2>
    )}
    <p className="text-sm text-white/80">
      {card.desc}
    </p>
  </div>

  {/* RIGHT SIDE - Image for cards with imageOnRight */}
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
            )}
          </motion.div>
        </AnimatePresence>

        {/* ARROWS with curved background */}
        {showArrows && isHovered && isAnimatedCard && (
          <>
            {/* Left Arrow with curved cutout */}
            <div className="absolute z-30" style={{ left: -4, top: "50%", transform: "translateY(-50%)" }}>
              <div
                className="absolute"
                style={{
                  right: -4,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 28,
                  height: 60,
                  background: isHovered && currentContent ? currentContent.bgColor : card.bgColor,
                  borderRadius: "0 40px 40px 0",
                }}
              />
              <button
                onClick={prevSlide}
                className="relative flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 z-20"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#ffffff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <ChevronLeft size={35} strokeWidth={2.5} style={{ color: isHovered && currentContent ? currentContent.bgColor : card.bgColor }} />
              </button>
            </div>

            {/* Right Arrow with curved cutout */}
            <div className="absolute z-30" style={{ right: -4, top: "50%", transform: "translateY(-50%)" }}>
              <div
                className="absolute"
                style={{
                  left: -2,
                  top: "50%",
                  transform: "translateY(-50%)",
                  width: 28,
                  height: 60,
                  background: isHovered && currentContent ? currentContent.bgColor : card.bgColor,
                  borderRadius: "40px 0 0 40px",
                }}
              />
              <button
                onClick={nextSlide}
                className="relative flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 z-50"
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  background: "#ffffff",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                <ChevronRight size={35} strokeWidth={2.5} style={{ color: isHovered && currentContent ? currentContent.bgColor : card.bgColor }} />
              </button>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}