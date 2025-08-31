import { useRef } from 'react';

/**
 * A minimal hook for accessing the user's webcam.  It returns a ref
 * that should be attached to a <video> element and a start function
 * that will request permission and assign the video stream to the
 * element.  Error handling is minimal for brevity.
 */
export function useCamera() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  async function startCamera() {
    if (typeof navigator !== 'undefined' && navigator.mediaDevices) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }
      } catch (err) {
        console.warn('Unable to access camera:', err);
      }
    }
  }

  return { videoRef, startCamera };
}