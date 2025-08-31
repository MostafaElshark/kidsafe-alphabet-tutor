import React from 'react';
import { useAppStore } from '@/lib/store';

/**
 * CameraPanel is a placeholder for webcam input and letter recognition.
 * When cameraEnabled is true the panel could show a live preview and
 * provide a button to perform vision recognition.  For this demo we
 * simply display a message and leave the implementation as an exercise.
 */
const CameraPanel: React.FC = () => {
  const { cameraEnabled } = useAppStore();

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-2">Camera</h2>
      {cameraEnabled ? (
        <p className="text-gray-700">Camera preview would appear here.</p>
      ) : (
        <p className="text-gray-700">Camera is disabled in settings.</p>
      )}
    </div>
  );
};

export default CameraPanel;