'use client';

import { motion } from "framer-motion";
import FeatureCardsGrid from "@/components/task1/FeatureCardsGrid";

export default function Task1Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8 pb-20 md:pb-8">
        
        {/* Header Section */}
        <div className="text-center mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 bg-clip-text text-transparent"
          >
            Your SkillsShishya Journey
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-gray-600 mt-2"
          >
            Step In, Skill Up, Stand Out. 🚀
          </motion.p>
        </div>

        {/* 4 Cards Grid */}
        <FeatureCardsGrid />

      

      </div>
    </div>
  );
}