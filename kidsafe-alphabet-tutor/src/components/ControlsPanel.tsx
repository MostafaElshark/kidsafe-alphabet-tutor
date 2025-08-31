import React from 'react';
import { useAppStore } from '@/lib/store';

/**
 * ControlsPanel contains the microphone button and any other controls
 * related to advancing through the lesson.  In this simplified demo
 * the mic button toggles the listening state and simulates a user
 * utterance.  After a short delay it adds a message to the memory
 * and awards a badge.  You would replace this with a call to a
 * speech recognition hook in a full implementation.
 */
const ControlsPanel: React.FC = () => {
  const {
    isListening,
    updateState,
    currentLetter,
    childName,
    earnBadge,
    addToMemory,
  } = useAppStore();

  const handleMicClick = () => {
    // Toggle listening on/off
    updateState({ isListening: !isListening });
    // Simulate a user utterance after a small delay when starting to listen
    if (!isListening) {
      setTimeout(() => {
        const simulatedInput = `Teach me ${currentLetter}`;
        addToMemory(childName, simulatedInput);
        earnBadge();
        updateState({ isListening: false });
      }, 2000);
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center space-y-4">
      <button
        onClick={handleMicClick}
        className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl ${
          isListening ? 'bg-red-500 animate-pulse' : 'bg-green-500'
        }`}
        aria-label="Microphone button"
      >
        🎤
      </button>
      <p className="text-sm text-gray-700">
        {isListening ? 'Listening…' : 'Press to speak'}
      </p>
    </div>
  );
};

export default ControlsPanel;