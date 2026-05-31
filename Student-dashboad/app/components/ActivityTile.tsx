'use client';

import { motion } from 'framer-motion';
import { Activity, TrendingUp, Clock } from 'lucide-react';

const activityData = [
  { day: 'Mon', hours: 2.5, color: 'from-purple-500/80 to-purple-600/80' },
  { day: 'Tue', hours: 3.2, color: 'from-purple-500/80 to-purple-600/80' },
  { day: 'Wed', hours: 1.8, color: 'from-purple-500/80 to-purple-600/80' },
  { day: 'Thu', hours: 4.0, color: 'from-purple-500/80 to-purple-600/80' },
  { day: 'Fri', hours: 2.0, color: 'from-purple-500/80 to-purple-600/80' },
  { day: 'Sat', hours: 1.5, color: 'from-purple-500/80 to-purple-600/80' },
  { day: 'Sun', hours: 0.5, color: 'from-purple-500/80 to-purple-600/80' },
];

export default function ActivityTile() {
  const maxHours = Math.max(...activityData.map(d => d.hours));

  return (
    <motion.section
      className="bento-card lg:col-span-2 group"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, type: "spring", stiffness: 300, damping: 25 }}
      whileHover={{ scale: 1.01 }}
    >
      <div className="relative z-10 p-5">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white font-semibold text-lg mb-1">Learning Activity</h3>
            <p className="text-gray-400 text-sm">Weekly study hours</p>
          </div>
          <div className="flex items-center gap-2 text-green-500">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm font-medium">+23%</span>
          </div>
        </div>
        
        <div className="flex items-end justify-between gap-2 h-48">
          {activityData.map((item, idx) => (
            <motion.div
              key={item.day}
              className="flex-1 flex flex-col items-center gap-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.05 }}
            >
              <motion.div
                className={`w-full bg-gradient-to-t ${item.color} rounded-lg relative overflow-hidden cursor-pointer
                           hover:from-purple-400 hover:to-blue-400 transition-all duration-300`}
                style={{ height: `${(item.hours / maxHours) * 140}px` }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <motion.div
                  className="absolute inset-0 bg-white/20"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.05, duration: 0.6 }}
                />
              </motion.div>
              <span className="text-xs text-gray-400">{item.day}</span>
              <span className="text-[10px] text-gray-500">{item.hours}h</span>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <Clock className="w-4 h-4" />
            <span>Total: 15.5 hours this week</span>
          </div>
          <div className="flex gap-1">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-purple-500/60" />
            ))}
          </div>
        </div>
      </div>
    </motion.section>
  );
}