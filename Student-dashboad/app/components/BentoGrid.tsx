'use client';

import { motion } from 'framer-motion';
import HeroTile from './HeroTile';
import CourseCard from './CourseCard';
import ActivityTile from './ActivityTile';
import { Course } from '@/types';

interface BentoGridProps {
  courses: Course[];
  userName: string;
  streak: number;
}

export default function BentoGrid({ courses, userName, streak }: BentoGridProps) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 auto-rows-min"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: 0.08,
            delayChildren: 0.1,
          },
        },
      }}
    >
      {/* Hero Tile - spans 2 columns on large screens */}
      <div className="md:col-span-2">
        <HeroTile name={userName} streak={streak} />
      </div>
      
      {/* Activity Tile - spans 2 columns */}
      <div className="md:col-span-2 lg:col-span-2">
        <ActivityTile />
      </div>
      
      {/* Course Tiles */}
      {courses.map((course, index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </motion.div>
  );
}