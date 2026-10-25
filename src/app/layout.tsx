import React from 'react';
import '../index.css';

export const metadata = {
  title: 'CuraFamily | Care that feels like family',
  description: 'Thoughtful support for the people you love, with trusted caregivers and a family-first approach that brings peace of mind every day.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,600&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body className="bg-[#FBFDFB] text-[#1B2921] antialiased">
        {children}
      </body>
    </html>
  );
}
