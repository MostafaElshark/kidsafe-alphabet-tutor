import { create } from 'zustand';
import type { AppState, MemoryEntry } from './types';

/**
 * Global state management using Zustand.  The store tracks the current
 * lesson letter, a memory of conversation turns, user preferences and
 * simple helper functions such as text‑to‑speech.  Memory entries are
 * capped at six items to preserve screen space.
 */
export const useAppStore = create<AppState>((set, get) => ({
  currentLetter: 'A',
  currentActivityIndex: 0,
  memory: [],
  childName: 'Friend',
  difficulty: 'Easy',
  isListening: false,
  isSpeaking: false,
  cameraEnabled: true,
  soundEnabled: true,
  speechRate: 1.0,
  language: 'en-US',
  badges: 1,
  vadEnabled: false,

  /**
   * Updates a subset of the global state.  This is a thin wrapper
   * around Zustand's set function that accepts a partial AppState.
   */
  updateState: (updates) => set(updates),

  /**
   * Appends a new utterance to the memory buffer.  If the buffer
   * exceeds six entries it discards the oldest items.
   */
  addToMemory: (speaker: string, text: string) => {
    const { memory } = get();
    const newMemory: MemoryEntry[] = [...memory, { speaker, text, timestamp: Date.now() }];
    if (newMemory.length > 6) {
      newMemory.splice(0, newMemory.length - 6);
    }
    set({ memory: newMemory });
  },

  /**
   * Speaks the provided text using the Web Speech API.  It updates
   * `isSpeaking` in the state so the UI can reflect when speaking
   * occurs.  The speech rate and language are respected from the
   * global state.  On completion the flag is reset.
   */
  speak: (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      const { speechRate, language } = get();
      utterance.rate = speechRate;
      utterance.pitch = 1.2;
      utterance.lang = language;

      utterance.onstart = () => set({ isSpeaking: true });
      utterance.onend = () => set({ isSpeaking: false });

      window.speechSynthesis.speak(utterance);
    }
  },

  /**
   * Increments the badge count up to a maximum of five.  Badges are
   * visualised in the ProgressStrip component.
   */
  earnBadge: () => {
    const { badges } = get();
    if (badges < 5) {
      set({ badges: badges + 1 });
    }
  },

  /**
   * Clears all remembered conversation entries.
   */
  clearMemory: () => {
    set({ memory: [] });
  },
}));