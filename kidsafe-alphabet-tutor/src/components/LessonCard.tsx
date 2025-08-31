import React from 'react';
import { useAppStore } from '@/lib/store';
import { alphabetData } from '@/lib/lessons';

/**
 * LessonCard displays the current letter along with its phoneme,
 * example words and a suggested activity.  The activities rotate
 * based on the currentActivityIndex in the global store.
 */
const LessonCard: React.FC = () => {
  const { currentLetter, currentActivityIndex } = useAppStore();
  const data = alphabetData[currentLetter];

  if (!data) return null;
  const { phoneme, sound, words, activities } = data;
  const activity = activities[currentActivityIndex] ?? activities[0];

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-4xl font-bold mb-2">{currentLetter}</h2>
      <p className="text-lg mb-1">
        <span className="font-semibold">Phoneme:</span> {phoneme}
      </p>
      <p className="text-lg mb-1">
        <span className="font-semibold">Sound:</span> {sound}
      </p>
      <p className="text-lg mb-2">
        <span className="font-semibold">Words:</span> {words.join(', ')}
      </p>
      <p className="italic text-gray-700">{activity}</p>
    </div>
  );
};

export default LessonCard;