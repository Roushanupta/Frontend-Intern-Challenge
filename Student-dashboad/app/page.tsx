import { Suspense } from 'react';
import { createServerSupabaseClient } from '@/lib/supabase-server';
import BentoGrid from './components/BentoGrid';
import Sidebar from './components/Sidebar';
import { Course } from '@/types';

// This is a Server Component that fetches data directly
async function getCourses(): Promise<Course[]> {
  const supabase = createServerSupabaseClient();
  
  const { data: courses, error } = await supabase
    .from('courses')
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    console.error('Supabase Error:', error);
    throw new Error(`Failed to fetch courses: ${error.message}`);
  }

  if (!courses || courses.length === 0) {
    // Return default courses if none exist (for demo purposes)
    return [
      {
        id: '1',
        title: 'Advanced React Patterns',
        progress: 75,
        icon_name: 'Atom',
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        title: 'TypeScript Mastery',
        progress: 45,
        icon_name: 'FileCode',
        created_at: new Date().toISOString(),
      },
      {
        id: '3',
        title: 'UI/UX Design Principles',
        progress: 90,
        icon_name: 'Palette',
        created_at: new Date().toISOString(),
      },
      {
        id: '4',
        title: 'Backend Development',
        progress: 30,
        icon_name: 'Server',
        created_at: new Date().toISOString(),
      },
    ];
  }

  return courses;
}

// Server Component
export default async function DashboardPage() {
  const courses = await getCourses();
  
  // Mock user data (would come from auth in production)
  const userData = {
    name: 'Alex',
    streak: 8,
  };

  return (
    <div className="min-h-screen bg-black">
      <SidebarWrapper />
      
      <main className="lg:ml-80 transition-all duration-300">
        <div className="container mx-auto px-4 lg:px-8 py-6 lg:py-8 pb-24 lg:pb-8">
          <Suspense fallback={<LoadingSkeleton />}>
            <BentoGrid 
              courses={courses} 
              userName={userData.name}
              streak={userData.streak}
            />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

// Client component for sidebar to handle interactivity
'use client';
function SidebarWrapper() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState('dashboard');

  return (
    <Sidebar 
      isCollapsed={isCollapsed}
      onToggle={() => setIsCollapsed(!isCollapsed)}
      activeItem={activeItem}
      onItemClick={setActiveItem}
    />
  );
}

// Loading skeleton component
function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className={`bento-card h-48 animate-pulse-slow ${i === 0 ? 'md:col-span-2' : ''} ${i === 1 ? 'md:col-span-2' : ''}`}
        >
          <div className="p-5 space-y-4">
            <div className="w-12 h-12 bg-white/10 rounded-xl" />
            <div className="h-4 bg-white/10 rounded w-3/4" />
            <div className="h-2 bg-white/10 rounded w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

// Add useState import for the client component
import { useState } from 'react';