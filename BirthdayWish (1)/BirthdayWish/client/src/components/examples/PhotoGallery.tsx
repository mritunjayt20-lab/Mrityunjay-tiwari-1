import PhotoGallery from '../PhotoGallery';

export default function PhotoGalleryExample() {
  const photos = [
    { url: '', caption: 'Our first adventure together' },
    { url: '', caption: 'That amazing sunset' },
    { url: '', caption: 'Just being us' },
    { url: '', caption: 'Your beautiful smile' },
    { url: '', caption: 'Making memories' },
    { url: '', caption: 'Forever my favorite' },
  ];

  return <PhotoGallery photos={photos} />;
}
