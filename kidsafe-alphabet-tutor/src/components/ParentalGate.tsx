import React, { useState } from 'react';

/**
 * ParentalGate asks a simple maths question before unlocking
 * restricted functionality such as the SettingsPanel.  The correct
 * answer is pulled from an environment variable (NEXT_PUBLIC_PARENTAL_GATE_ANSWER)
 * if available, otherwise it defaults to "12".  Once unlocked the
 * component simply renders its children (if any) via the React
 * conditional in the parent component.  In this simplified demo the
 * gate displays a message when unlocked rather than actually hiding
 * the settings.
 */
const ParentalGate: React.FC = () => {
  const [answer, setAnswer] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const correctAnswer = process.env.NEXT_PUBLIC_PARENTAL_GATE_ANSWER || '12';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === correctAnswer) {
      setUnlocked(true);
    } else {
      alert('Incorrect answer. Please ask a parent to help.');
    }
    setAnswer('');
  };

  return (
    <div className="mt-6 bg-white p-4 rounded-lg shadow">
      {!unlocked ? (
        <form onSubmit={handleSubmit} className="space-y-2">
          <p className="font-bold">Parent access required.</p>
          <p>To unlock settings, please answer: What is 6 + 6?</p>
          <input
            type="number"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="border p-2 w-full rounded"
            placeholder="Enter answer"
          />
          <button
            type="submit"
            className="px-4 py-2 bg-blue-500 text-white rounded"
          >
            Submit
          </button>
        </form>
      ) : (
        <p className="text-green-600 font-semibold">Parental gate unlocked. You may now change settings.</p>
      )}
    </div>
  );
};

export default ParentalGate;