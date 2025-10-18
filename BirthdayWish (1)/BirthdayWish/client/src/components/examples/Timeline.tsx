import Timeline from '../Timeline';

export default function TimelineExample() {
  const events = [
    {
      date: 'January 2024',
      title: 'The Day We Met',
      description: 'The moment our eyes first met, I knew something special was beginning',
    },
    {
      date: 'March 2024',
      title: 'Our First Date',
      description: 'Coffee turned into dinner, and hours felt like minutes',
    },
    {
      date: 'June 2024',
      title: 'First Adventure',
      description: 'That weekend trip where we got lost but found so much more',
    },
    {
      date: 'September 2024',
      title: 'Milestone Moment',
      description: 'When I realized you were the one I wanted forever',
    },
  ];

  return <Timeline events={events} />;
}
