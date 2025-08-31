import React from 'react';
import { useAppStore } from '@/lib/store';

/**
 * AvatarPanel shows a friendly robot emoji and greets the child by name.
 * In a full implementation you might replace the emoji with an animated
 * character that lip‑syncs to spoken output.  The name is pulled from
 * the global state via Zustand.
 */
const AvatarPanel: React.FC = () => {
  const { childName } = useAppStore();

  return (
    <div className="bg-white p-4 rounded-lg shadow text-center flex flex-col items-center">
      <div className="text-6xl animate-bounce">🤖</div>
      <h2 className="text-2xl font-bold mt-2">Hello, {childName}!</h2>
      <p className="text-sm text-gray-700">I'm Alphabot! Let's learn together.</p>
    </div>
  );
};

export default AvatarPanel;