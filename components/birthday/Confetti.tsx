'use client';

import { useEffect, useState } from 'react';

// ==========================================
// CONFETTI COMPONENT
// High density confetti animation for intro screen
// ==========================================

interface ConfettiPiece {
  id: number;
  left: number;
  delay: number;
  duration: number;
  type: 'heart' | 'circle' | 'square';
  color: string;
  size: number;
}

export default function Confetti() {
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    // Replace confetti colors here
    const colors = ['#ff6b6b', '#ffc0cb', '#ff8fab', '#ffb3c1', '#fb6f92', '#ff99ac'];
    
    // Generate confetti pieces
    const pieces: ConfettiPiece[] = [];
    for (let i = 0; i < 60; i++) {
      pieces.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 3 + Math.random() * 4,
        type: ['heart', 'circle', 'square'][Math.floor(Math.random() * 3)] as 'heart' | 'circle' | 'square',
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 8 + Math.random() * 10,
      });
    }
    setConfetti(pieces);
  }, []);

  return (
    <div className="confetti-container">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className={`confetti ${piece.type}`}
          style={{
            left: `${piece.left}%`,
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
            backgroundColor: piece.type !== 'heart' ? piece.color : 'transparent',
            width: piece.size,
            height: piece.size,
          }}
        >
          {piece.type === 'heart' && (
            <span style={{ color: piece.color }}>❤</span>
          )}
        </div>
      ))}
    </div>
  );
}
