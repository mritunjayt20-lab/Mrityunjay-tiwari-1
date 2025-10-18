import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return <HeroSection name="Beautiful" onScrollToMessage={() => console.log('Scroll to message')} />;
}
