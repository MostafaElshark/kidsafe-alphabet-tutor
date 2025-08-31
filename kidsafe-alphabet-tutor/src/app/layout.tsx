import './globals.css';
import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'KidSafe Alphabet Tutor',
  description: 'Kid-friendly speech-first alphabet learning agent',
};

/**
 * Root layout for the application.  This component wraps every page in the
 * appropriate HTML structure and imports the global CSS.  For additional
 * metadata or global providers (state management, theming, etc.) you would
 * extend this component accordingly.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}