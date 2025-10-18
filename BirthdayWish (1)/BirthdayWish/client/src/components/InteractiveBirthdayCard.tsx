import { Card } from "@/components/ui/card";
import { useState } from "react";
import { Gift, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

interface InteractiveBirthdayCardProps {
  cardMessage: string;
}

export default function InteractiveBirthdayCard({ cardMessage }: InteractiveBirthdayCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="py-20 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Your Birthday Card
          </h2>
          <p className="text-muted-foreground">Click to open your special surprise</p>
        </div>

        <div className="relative min-h-[400px] flex items-center justify-center">
          {!isOpen ? (
            <Button
              onClick={() => setIsOpen(true)}
              data-testid="button-open-card"
              size="lg"
              className="group relative overflow-visible"
            >
              <div className="absolute -inset-2 bg-primary/20 rounded-lg blur-xl group-hover:bg-primary/30 transition-all animate-pulse-soft" />
              <Gift className="mr-2" size={24} />
              <span className="text-lg font-semibold">Open Your Birthday Card</span>
            </Button>
          ) : (
            <div className="w-full animate-fade-in">
              <Card className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/20">
                <div className="absolute top-0 right-0 p-6">
                  <Heart className="text-primary animate-heart-beat" size={48} fill="currentColor" />
                </div>
                <div className="p-12">
                  <div className="space-y-6">
                    <div className="text-center">
                      <h3 className="text-3xl font-serif font-bold text-foreground mb-4">
                        🎂 Happy Birthday! 🎂
                      </h3>
                    </div>
                    <div className="font-script text-2xl text-foreground leading-relaxed text-center whitespace-pre-line">
                      {cardMessage}
                    </div>
                    <div className="flex justify-center gap-2 mt-8">
                      <Heart className="text-primary" size={20} fill="currentColor" />
                      <Heart className="text-primary" size={20} fill="currentColor" />
                      <Heart className="text-primary" size={20} fill="currentColor" />
                    </div>
                  </div>
                </div>
              </Card>
              <div className="text-center mt-6">
                <Button
                  onClick={() => setIsOpen(false)}
                  data-testid="button-close-card"
                  variant="outline"
                >
                  Close Card
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
