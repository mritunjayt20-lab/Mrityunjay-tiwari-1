import { useRef } from "react";
import HeroSection from "@/components/HeroSection";
import LoveLetterCard from "@/components/LoveLetterCard";
import PhotoGallery from "@/components/PhotoGallery";
import Timeline from "@/components/Timeline";
import BirthdayWishes from "@/components/BirthdayWishes";
import InteractiveBirthdayCard from "@/components/InteractiveBirthdayCard";
import CountdownTimer from "@/components/CountdownTimer";
import ConfettiEffect from "@/components/ConfettiEffect";
import Footer from "@/components/Footer";

export default function Birthday() {
  const messageRef = useRef<HTMLDivElement>(null);

  const scrollToMessage = () => {
    messageRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const photos = [
    { url: "", caption: "Our first adventure together" },
    { url: "", caption: "That amazing sunset we watched" },
    { url: "", caption: "Just being us, no filter needed" },
    { url: "", caption: "Your beautiful smile lights up my world" },
    { url: "", caption: "Making memories that last forever" },
    { url: "", caption: "Forever my favorite person" },
  ];

  const timelineEvents = [
    {
      date: "The Beginning",
      title: "The Day We Met",
      description: "The moment our eyes first met, I knew something special was beginning",
    },
    {
      date: "First Moments",
      title: "Getting to Know You",
      description: "Every conversation revealed another reason to fall for you",
    },
    {
      date: "Special Day",
      title: "Our First Adventure",
      description: "That day when we explored the world together and found magic in every moment",
    },
    {
      date: "Growing Together",
      title: "Building Our Story",
      description: "Every day with you adds another beautiful chapter to our journey",
    },
  ];

  const wishes = [
    {
      icon: "sparkles" as const,
      title: "Joy & Happiness",
      message: "May your days be filled with laughter, your heart with love, and your life with endless joy",
    },
    {
      icon: "star" as const,
      title: "Dreams Come True",
      message: "May all your dreams and aspirations become reality, and may you reach every star you aim for",
    },
    {
      icon: "gift" as const,
      title: "Wonderful Surprises",
      message: "May life bring you beautiful surprises and moments that take your breath away",
    },
    {
      icon: "cake" as const,
      title: "Sweet Moments",
      message: "May every day be as sweet as birthday cake and as special as this celebration",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <ConfettiEffect />
      
      <HeroSection name="Beautiful" onScrollToMessage={scrollToMessage} />
      
      <div ref={messageRef}>
        <LoveLetterCard
          message={`Happy birthday to the most amazing person in my life! 

Every moment with you is a treasure, and I'm so grateful for all the memories we've created together. You light up my world with your smile, your laughter, and your beautiful soul.

Your kindness, your strength, and your love inspire me every single day. You make the ordinary extraordinary, and the simple moments unforgettable.

I hope this birthday brings you as much joy as you bring to everyone around you. Here's to another year of adventures, love, and happiness together!

Thank you for being you, and for letting me be part of your journey.`}
          signature="Your Biggest Fan"
        />
      </div>

      <PhotoGallery photos={photos} />

      <Timeline events={timelineEvents} />

      <CountdownTimer startDate="2024-01-01" label="Together" />

      <BirthdayWishes wishes={wishes} />

      <InteractiveBirthdayCard
        cardMessage={`Wishing you the most magical birthday filled with love, laughter, and all the happiness in the world! 

You deserve everything wonderful today and always.

Happy Birthday! 🎂✨`}
      />

      <Footer message="Made with love, just for you" />
    </div>
  );
}
