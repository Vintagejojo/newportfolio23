'use client';
import { useEffect, useRef, useState } from 'react';

const GLYPHS = 'αβγδεζηθικλμνξοπρστυφχψω';
const FRAME_MS = 30;
const LETTERS_PER_FRAME = 1 / 3;

const scramble = (text, revealed) =>
  Array.from(text, (char, index) =>
    index < revealed || char === ' '
      ? char
      : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
  ).join('');

// Scrambles into Greek letters on hover, then resolves left to right.
// Decorative only: screen readers always get the real text.
export default function AnimateText({ text, className = '' }) {
  const [scrambled, setScrambled] = useState(null);
  const intervalRef = useRef(null);

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const handleMouseEnter = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let revealed = 0;
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (revealed >= text.length) {
        clearInterval(intervalRef.current);
        setScrambled(null);
        return;
      }
      setScrambled(scramble(text, revealed));
      revealed += LETTERS_PER_FRAME;
    }, FRAME_MS);
  };

  return (
    <span className={className} onMouseEnter={handleMouseEnter}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{scrambled ?? text}</span>
    </span>
  );
}
