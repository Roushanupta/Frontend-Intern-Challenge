'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import ProgressBar from './ProgressBar';
import { Course } from '@/types';

interface CourseCardProps {
  course: Course;
  index: number;
}

export default function CourseCard({ course, index }: CourseCardProps) {
  const IconComponent = (Icons as any)[course.icon_name] || Icons.BookOpen;

  return (
    <motion.article
      className="bento-card group cursor-pointer relative grain-texture"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        type: "spring",
        stiffness: 300,
        damping: 25
      }}
      whileHover={{ 
        scale: 1.02,
        transition: { type: "spring", stiffness: 400, damping: 17 }
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        e.currentTarget.style.setProperty('--mouse-x', `${x}%`);
        e.currentTarget.style.setProperty('--mouse-y', `${y}%`);
      }}
    >
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 
                        flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-6 h-6 text-purple-400" />
          </div>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
        
        <h3 className="text-white font-semibold text-lg mb-3 line-clamp-1">
          {course.title}
        </h3>
        
        <ProgressBar progress={course.progress} />
        
        <div className="mt-4 pt-3 border-t border-white/10 flex justify-between items-center text-xs text-gray-400">
          <span>Last active: Today</span>
          <span className="text-purple-400 group-hover:translate-x-1 transition-transform duration-200">
            Continue →
          </span>
        </div>
      </div>
      
      {/* Background gradient mesh */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl" />
      </div>
    </motion.article>
  );
}