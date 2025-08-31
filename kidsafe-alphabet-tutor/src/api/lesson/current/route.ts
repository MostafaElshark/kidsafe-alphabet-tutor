import { NextResponse } from 'next/server';
import { alphabetData } from '@/lib/lessons';

/**
 * API route for fetching lesson data.  It accepts an optional
 * query parameter `letter` and returns the corresponding entry from
 * alphabetData.  If no letter is provided it defaults to "A".  In
 * production this might pull personalised lesson content from a
 * database or service.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const letter = (url.searchParams.get('letter') || 'A').toUpperCase();
  const data = alphabetData[letter] || alphabetData['A'];
  return NextResponse.json({ letter, data });
}