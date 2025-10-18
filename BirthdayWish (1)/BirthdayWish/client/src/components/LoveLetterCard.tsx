import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";
import { useState } from "react";

interface LoveLetterCardProps {
  message: string;
  signature?: string;
}

export default function LoveLetterCard({ message, signature }: LoveLetterCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = message.length > 300;
  const displayMessage = shouldTruncate && !isExpanded ? message.slice(0, 300) + "..." : message;

  return (
    <section className="py-20 px-6" id="message">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <Heart className="mx-auto mb-4 text-primary" size={48} fill="currentColor" />
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            A Special Message
          </h2>
          <p className="text-muted-foreground">From the heart</p>
        </div>

        <Card className="p-8 md:p-12 backdrop-blur-sm bg-card/80 border-card-border">
          <div className="font-script text-2xl md:text-3xl text-foreground leading-relaxed whitespace-pre-line">
            {displayMessage}
          </div>
          
          {shouldTruncate && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              data-testid="button-toggle-message"
              className="mt-6 text-primary hover-elevate active-elevate-2 px-4 py-2 rounded-md transition-all"
            >
              {isExpanded ? "Show Less" : "Read More"}
            </button>
          )}

          {signature && (
            <div className="mt-12 text-right">
              <p className="font-script text-2xl text-primary">With all my love,</p>
              <p className="font-script text-3xl text-foreground mt-2">{signature}</p>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
}
