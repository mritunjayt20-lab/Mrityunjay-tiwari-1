import BirthdayWishes from '../BirthdayWishes';

export default function BirthdayWishesExample() {
  const wishes = [
    {
      icon: 'sparkles' as const,
      title: 'Joy & Happiness',
      message: 'May your days be filled with laughter, your heart with love, and your life with endless joy',
    },
    {
      icon: 'star' as const,
      title: 'Dreams Come True',
      message: 'May all your dreams and aspirations become reality, and may you reach every star you aim for',
    },
    {
      icon: 'gift' as const,
      title: 'Wonderful Surprises',
      message: 'May life bring you beautiful surprises and moments that take your breath away',
    },
    {
      icon: 'cake' as const,
      title: 'Sweet Moments',
      message: 'May every day be as sweet as birthday cake and as special as this celebration',
    },
  ];

  return <BirthdayWishes wishes={wishes} />;
}
