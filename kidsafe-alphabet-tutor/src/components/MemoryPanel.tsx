import React from 'react';
import { useAppStore } from '@/lib/store';

/**
 * MemoryPanel displays the last few conversation turns stored in the
 * global state.  When there are no messages it shows a friendly
 * placeholder message.
 */
const MemoryPanel: React.FC = () => {
  const { memory } = useAppStore();

  return (
    <div className="bg-white p-4 rounded-lg shadow max-h-64 overflow-y-auto">
      <h2 className="text-2xl font-bold mb-2">Memory</h2>
      {memory.length === 0 ? (
        <p className="text-gray-700">No conversations yet.</p>
      ) : (
        <ul className="space-y-1 text-sm">
          {memory.map((entry, idx) => (
            <li key={idx}>
              <strong>{entry.speaker}:</strong> {entry.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MemoryPanel;