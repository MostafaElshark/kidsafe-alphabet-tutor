import React from 'react';
import { useAppStore } from '@/lib/store';

/**
 * ProgressStrip renders a row of dots indicating how many badges
 * the child has earned.  A total of five badges can be displayed.
 */
const ProgressStrip: React.FC = () => {
  const { badges } = useAppStore();
  const totalBadges = 5;

  return (
    <div className="mt-6 flex justify-center space-x-2">
      {Array.from({ length: totalBadges }).map((_, idx) => (
        <span
          key={idx}
          className={`w-6 h-6 rounded-full ${idx < badges ? 'bg-yellow-400' : 'bg-gray-300'}`}
        />
      ))}
    </div>
  );
};

export default ProgressStrip;