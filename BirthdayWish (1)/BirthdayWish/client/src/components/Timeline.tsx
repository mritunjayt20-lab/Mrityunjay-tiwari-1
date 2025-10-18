import { Card } from "@/components/ui/card";
import { Heart } from "lucide-react";

interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <section className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Our Journey Together
          </h2>
          <p className="text-muted-foreground">Every milestone, every moment</p>
        </div>

        <div className="relative">
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/30 transform md:-translate-x-1/2" />

          <div className="space-y-12">
            {events.map((event, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                } flex-col`}
              >
                <div className="hidden md:block flex-1" />
                
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10">
                  <Heart
                    className="absolute -top-2 -left-2 text-primary"
                    size={32}
                    fill="currentColor"
                  />
                </div>

                <div className="flex-1 ml-20 md:ml-0 md:px-8 w-full">
                  <Card className="p-6 hover-elevate transition-all">
                    <div className="mb-2">
                      <span className="text-sm font-medium text-primary">{event.date}</span>
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground">{event.description}</p>
                  </Card>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
