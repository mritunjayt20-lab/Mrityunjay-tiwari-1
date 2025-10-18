import { useEffect, useState } from "react";

interface Confetti {
  id: number;
  left: string;
  delay: string;
  color: string;
  size: string;
}

export default function ConfettiEffect() {
  const [confetti, setConfetti] = useState<Confetti[]>([]);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const colors = ["#E879F9", "#F472B6", "#FB923C", "#FBBF24", "#A78BFA"];
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: `${8 + Math.random() * 12}px`,
    }));
    setConfetti(pieces);

    const timer = setTimeout(() => setShow(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!show) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {confetti.map((piece) => (
        <div
          key={piece.id}
          className="absolute animate-confetti"
          style={{
            left: piece.left,
            animationDelay: piece.delay,
            top: "-20px",
          }}
        >
          <div
            style={{
              width: piece.size,
              height: piece.size,
              backgroundColor: piece.color,
              borderRadius: "2px",
            }}
          />
        </div>
      ))}
    </div>
  );
}
