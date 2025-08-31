/**
 * A single utterance in the conversation memory.  It records the
 * speaker (typically the child's name or "Agent"), the text of the
 * utterance and a timestamp in milliseconds since the epoch.
 */
export interface MemoryEntry {
  speaker: string;
  text: string;
  timestamp: number;
}

/**
 * Definition of the global application state.  Zustand uses this
 * interface to infer the shape of the store.  Many of these fields
 * correspond directly to UI preferences or features (camera,
 * soundEnabled, vadEnabled, etc.).  Function properties perform
 * updates and side effects.
 */
export interface AppState {
  currentLetter: string;
  currentActivityIndex: number;
  memory: MemoryEntry[];
  childName: string;
  difficulty: string;
  isListening: boolean;
  isSpeaking: boolean;
  cameraEnabled: boolean;
  soundEnabled: boolean;
  speechRate: number;
  language: string;
  badges: number;
  vadEnabled: boolean;
  updateState: (updates: Partial<AppState>) => void;
  addToMemory: (speaker: string, text: string) => void;
  speak: (text: string) => void;
  earnBadge: () => void;
  clearMemory: () => void;
}