/**
 * Placeholder functions for speech processing.  In a real application
 * these would call cloud services (e.g. OpenAI or Google Speech‑to‑Text)
 * or locally embedded models.  They are provided as async functions
 * even though they do nothing so they can be awaited without errors.
 */

export async function transcribeSpeech(): Promise<string> {
  // TODO: connect to a real speech recognition service
  return '';
}

export async function speakText(text: string): Promise<void> {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  }
}