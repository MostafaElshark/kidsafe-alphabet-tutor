import { NextResponse } from 'next/server';

/**
 * API route that echoes a message.  In a production version of this
 * project you would forward the incoming message to a dialogue
 * management system or an LLM.  For now it simply echoes back what
 * it received.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = body?.message ?? '';
    return NextResponse.json({ reply: `You said: ${message}` });
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}