'use client';

import { motion } from 'framer-motion';
import { Flame, Calendar, Award } from 'lucide-react';

interface HeroTileProps {
  name: string;
  streak: number;
}

export default function HeroTile({ name, streak }: HeroTileProps) {
  return (
    <motion.section
      className="bento-card lg:col-span-2 row-span-1 group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="relative z-10 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs text-purple-300 font-medium">Active Now</span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-bold text-white">
              Welcome back, {name}!
            </h1>
            <p className="text-gray-400 text-lg">
              Ready to continue your learning journey?
            </p>
          </div>
          
          <div className="flex gap-4">
            <div className="glass-effect rounded-xl p-4 text-center min-w-[100px]">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Flame className="w-5 h-5 text-orange-500" />
                <span className="text-2xl font-bold text-white">{streak}</span>
              </div>
              <p className="text-xs text-gray-400">Day Streak</p>
            </div>
            
            <div className="glass-effect rounded-xl p-4 text-center min-w-[100px]">
              <div className="flex items-center justify-center gap-2 mb-1">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="text-2xl font-bold text-white">12</span>
              </div>
              <p className="text-xs text-gray-400">Achievements</p>
            </div>
          </div>
        </div>
        
        {/* Animated streak indicator */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Calendar className="w-4 h-4" />
            <span>You've been learning for {streak} days straight!</span>
          </div>
          <div className="mt-3 flex gap-1">
            {[...Array(7)].map((_, i) => (
              <motion.div
                key={i}
                className={`h-1 flex-1 rounded-full ${i < (streak % 7) ? 'bg-gradient-to-r from-purple-500 to-blue-500' : 'bg-white/10'}`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}