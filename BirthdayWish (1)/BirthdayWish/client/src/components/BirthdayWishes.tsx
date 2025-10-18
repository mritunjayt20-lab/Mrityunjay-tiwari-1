import { Card } from "@/components/ui/card";
import { Sparkles, Star, Gift, Cake } from "lucide-react";

interface Wish {
  icon: "sparkles" | "star" | "gift" | "cake";
  title: string;
  message: string;
}

interface BirthdayWishesProps {
  wishes: Wish[];
}

const iconMap = {
  sparkles: Sparkles,
  star: Star,
  gift: Gift,
  cake: Cake,
};

export default function BirthdayWishes({ wishes }: BirthdayWishesProps) {
  return (
    <section className="py-20 px-6 bg-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Wishes for Your Special Year
          </h2>
          <p className="text-muted-foreground">May all your dreams come true</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {wishes.map((wish, index) => {
            const Icon = iconMap[wish.icon];
            return (
              <Card
                key={index}
                className="p-8 hover-elevate transition-all group"
                data-testid={`card-wish-${index}`}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-md group-hover:scale-110 transition-transform">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-3">
                      {wish.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{wish.message}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
