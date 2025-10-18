import { Heart } from "lucide-react";
import { useState, useEffect } from "react";

interface HeroSectionProps {
  name: string;
  onScrollToMessage?: () => void;
}

export default function HeroSection({ name, onScrollToMessage }: HeroSectionProps) {
  const [showContent, setShowContent] = useState(false);
  const [hearts, setHearts] = useState<Array<{ id: number; left: string; delay: string }>>([]);

  useEffect(() => {
    setShowContent(true);
    const heartElements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
    }));
    setHearts(heartElements);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {hearts.map((heart) => (
          <Heart
            key={heart.id}
            className="absolute text-primary/20 animate-float"
            style={{
              left: heart.left,
              top: `${Math.random() * 100}%`,
              animationDelay: heart.delay,
              width: `${20 + Math.random() * 30}px`,
              height: `${20 + Math.random() * 30}px`,
            }}
            fill="currentColor"
          />
        ))}
      </div>

      <div
        className={`relative z-10 text-center px-6 transition-all duration-1000 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <Heart className="mx-auto mb-8 text-primary animate-heart-beat" size={64} fill="currentColor" />
        <h1 className="text-6xl md:text-8xl font-serif font-bold text-foreground mb-6">
          Happy Birthday
        </h1>
        <p className="text-4xl md:text-6xl font-script text-primary mb-12">{name}!</p>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
          Today is all about celebrating you and the incredible person you are
        </p>
        <button
          onClick={onScrollToMessage}
          data-testid="button-scroll-message"
          className="group px-8 py-4 bg-primary text-primary-foreground rounded-md hover-elevate active-elevate-2 transition-all"
        >
          <span className="font-medium">Read Your Special Message</span>
        </button>
        <div className="mt-16 animate-pulse-soft">
          <p className="text-sm text-muted-foreground">Scroll down</p>
          <div className="mt-2 w-6 h-10 mx-auto border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-muted-foreground/50 rounded-full animate-float" />
          </div>
        </div>
      </div>
    </section>
  );
}
