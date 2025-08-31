import { NextResponse } from 'next/server';

/**
 * API route that returns a recognised letter from a provided image.  In
 * this stub it always returns "A".  A real implementation would
 * accept a form‑encoded or base64 image and perform inference using
 * TensorFlow.js or a backend model.
 */
export async function POST() {
  return NextResponse.json({ letter: 'A' });
}