import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";

interface CountdownTimerProps {
  startDate: string;
  label?: string;
}

interface TimeUnits {
  years: number;
  months: number;
  days: number;
  hours: number;
}

export default function CountdownTimer({ startDate, label = "Together" }: CountdownTimerProps) {
  const [timeUnits, setTimeUnits] = useState<TimeUnits>({ years: 0, months: 0, days: 0, hours: 0 });

  useEffect(() => {
    const calculateTime = () => {
      const start = new Date(startDate);
      const now = new Date();
      
      let years = now.getFullYear() - start.getFullYear();
      let months = now.getMonth() - start.getMonth();
      let days = now.getDate() - start.getDate();
      let hours = now.getHours() - start.getHours();

      if (hours < 0) {
        days--;
        hours += 24;
      }
      if (days < 0) {
        months--;
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      if (months < 0) {
        years--;
        months += 12;
      }

      setTimeUnits({ years, months, days, hours });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 3600000);
    return () => clearInterval(interval);
  }, [startDate]);

  const units = [
    { value: timeUnits.years, label: "Years" },
    { value: timeUnits.months, label: "Months" },
    { value: timeUnits.days, label: "Days" },
    { value: timeUnits.hours, label: "Hours" },
  ];

  return (
    <section className="py-20 px-6 bg-accent/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Time {label}
          </h2>
          <p className="text-muted-foreground">Every moment counts</p>
        </div>

        <Card className="p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {units.map((unit, index) => (
              <div
                key={index}
                className="text-center"
                data-testid={`timer-${unit.label.toLowerCase()}`}
              >
                <div className="text-5xl md:text-6xl font-serif font-bold text-primary mb-2">
                  {unit.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground uppercase tracking-wide">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}
