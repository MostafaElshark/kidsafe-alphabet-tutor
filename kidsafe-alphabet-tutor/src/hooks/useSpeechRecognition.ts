import { useEffect } from 'react';

/**
 * A tiny wrapper around the browser's SpeechRecognition API.  It accepts
 * a callback which is invoked with the final transcript when the
 * recogniser produces a result.  Because the API is only available in
 * certain browsers this hook guards against SSR and unsupported
 * environments.  In this demo we do not start the recognition here –
 * instead the ControlsPanel simulates speech input.
 */
export function useSpeechRecognition(onResult: (text: string) => void) {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition: typeof window.SpeechRecognition | undefined =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      onResult(transcript);
    };
    recognition.onerror = () => {};
    recognition.onend = () => {};
    // do not start automatically; caller must call recognition.start()
    return () => {
      recognition.abort();
    };
  }, [onResult]);
}