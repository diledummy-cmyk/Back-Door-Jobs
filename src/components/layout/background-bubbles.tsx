'use client';

import { useEffect, useState } from 'react';

const bubbleColors = [
  'from-primary/30 to-accent/30',
  'from-destructive/30 to-primary/30',
  'from-accent/30 to-secondary/30',
  'from-blue-400/30 to-indigo-500/30',
  'from-green-400/30 to-teal-500/30',
  'from-yellow-400/30 to-orange-500/30',
];

interface Bubble {
  id: number;
  style: React.CSSProperties;
  className: string;
}

export function BackgroundBubbles() {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  useEffect(() => {
    const generateBubbles = () => {
      return Array.from({ length: 15 }).map((_, i) => ({
        id: i,
        style: {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          width: `${Math.random() * 150 + 50}px`,
          height: `${Math.random() * 150 + 50}px`,
          animationDelay: `${Math.random() * 15}s`,
          animationDuration: `${Math.random() * 20 + 25}s`,
        },
        className: `absolute rounded-full bg-gradient-to-br filter blur-2xl animate-bubble ${bubbleColors[i % bubbleColors.length]}`,
      }));
    };
    setBubbles(generateBubbles());
  }, []);

  if (bubbles.length === 0) {
    return null;
  }

  return (
    <div className="fixed inset-0 -z-50 overflow-hidden opacity-20 dark:opacity-25 transition-opacity duration-500">
      <div className="relative h-full w-full">
        {bubbles.map(bubble => (
          <div key={bubble.id} className={bubble.className} style={bubble.style} />
        ))}
      </div>
    </div>
  );
}
