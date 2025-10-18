import { Heart } from "lucide-react";

interface FooterProps {
  message?: string;
  date?: string;
}

export default function Footer({ message = "Made with love", date }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const displayDate = date || currentYear.toString();

  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="text-muted-foreground">{message}</span>
          <Heart className="text-primary animate-heart-beat" size={20} fill="currentColor" />
        </div>
        <p className="text-sm text-muted-foreground">{displayDate}</p>
      </div>
    </footer>
  );
}
