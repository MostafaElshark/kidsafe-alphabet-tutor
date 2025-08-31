/**
 * Hook providing a simple text‑to‑speech function using the Web Speech
 * API.  It exposes a single method `speak` that queues a piece of
 * speech on the browser's speech synthesiser.  In a complete
 * application you might expose additional options such as pitch,
 * language or voice selection.
 */
export function useTextToSpeech() {
  const speak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };
  return { speak };
}