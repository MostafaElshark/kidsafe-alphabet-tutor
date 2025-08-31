import React from 'react';
import { useAppStore } from '@/lib/store';

/**
 * SettingsPanel exposes a handful of toggles and controls so a parent
 * can customise the experience.  These settings live in the global
 * store and update instantly.  The panel is gated by the ParentalGate
 * component so children cannot change them without permission.
 */
const SettingsPanel: React.FC = () => {
  const {
    cameraEnabled,
    soundEnabled,
    speechRate,
    updateState,
    clearMemory,
  } = useAppStore();

  return (
    <div className="bg-white p-4 rounded-lg shadow space-y-4">
      <h2 className="text-2xl font-bold">Settings</h2>
      <div className="flex items-center justify-between">
        <label htmlFor="camera-toggle" className="cursor-pointer">Camera</label>
        <input
          id="camera-toggle"
          type="checkbox"
          checked={cameraEnabled}
          onChange={(e) => updateState({ cameraEnabled: e.target.checked })}
        />
      </div>
      <div className="flex items-center justify-between">
        <label htmlFor="sound-toggle" className="cursor-pointer">Sound</label>
        <input
          id="sound-toggle"
          type="checkbox"
          checked={soundEnabled}
          onChange={(e) => updateState({ soundEnabled: e.target.checked })}
        />
      </div>
      <div className="flex items-center justify-between">
        <label htmlFor="speech-rate" className="cursor-pointer">Speech Rate</label>
        <input
          id="speech-rate"
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speechRate}
          onChange={(e) => updateState({ speechRate: parseFloat(e.target.value) })}
        />
      </div>
      <button
        onClick={() => clearMemory()}
        className="px-4 py-2 bg-red-500 text-white rounded"
      >
        Clear Memory
      </button>
    </div>
  );
};

export default SettingsPanel;