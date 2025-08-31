'use client';

import { useEffect, useState } from 'react';
import AvatarPanel from '@/components/AvatarPanel';
import LessonCard from '@/components/LessonCard';
import CameraPanel from '@/components/CameraPanel';
import ControlsPanel from '@/components/ControlsPanel';
import MemoryPanel from '@/components/MemoryPanel';
import ProgressStrip from '@/components/ProgressStrip';
import SettingsPanel from '@/components/SettingsPanel';
import ParentalGate from '@/components/ParentalGate';
import { useAppStore } from '@/lib/store';

/**
 * The main page component.  It renders the header and arranges the
 * various panels in a responsive grid.  On mount it delivers a
 * welcome message via the store's speech synthesis helper.
 */
export default function Home() {
  const {
    currentLetter,
    speak,
  } = useAppStore();

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Deliver a welcome message shortly after mounting.  In a real app you
    // might wait for the speech synthesis voices to load before speaking.
    setTimeout(() => {
      speak(`Hi! I'm Alphabot! Let's learn the letter ${currentLetter} together!`);
    }, 1000);
  }, [currentLetter, speak]);

  if (!isClient) return null;

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="max-w-7xl mx-auto">
        <header className="text-center text-white mb-8">
          <h1 className="text-6xl font-bold mb-4 animate-bounce">
            🌈 ABC Learning Adventure! 🎈
          </h1>
          <p className="text-xl">Let's learn the alphabet together!</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="space-y-6">
            <AvatarPanel />
            <MemoryPanel />
          </div>

          {/* Center Column */}
          <div className="space-y-6">
            <LessonCard />
            <ControlsPanel />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <CameraPanel />
            <SettingsPanel />
          </div>
        </div>

        <ProgressStrip />
        <ParentalGate />
      </div>
    </main>
  );
}