import { Card } from "@/components/ui/card";
import { useState } from "react";
import { X } from "lucide-react";

interface Photo {
  url: string;
  caption: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <section className="py-20 px-6 bg-accent/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Our Beautiful Memories
          </h2>
          <p className="text-muted-foreground">Moments we'll cherish forever</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <button
              key={index}
              onClick={() => setSelectedPhoto(photo)}
              data-testid={`button-photo-${index}`}
              className="group focus:outline-none"
            >
              <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all">
                <div className="aspect-square bg-muted/30 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                    <div className="text-center">
                      <div className="text-6xl mb-2">📷</div>
                      <p className="text-sm">Photo {index + 1}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-card">
                  <p className="font-script text-lg text-foreground text-center">{photo.caption}</p>
                </div>
              </Card>
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-md flex items-center justify-center p-6"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            data-testid="button-close-photo"
            className="absolute top-6 right-6 p-2 bg-card rounded-md hover-elevate active-elevate-2"
          >
            <X size={24} />
          </button>
          <div className="max-w-4xl w-full">
            <Card className="overflow-hidden">
              <div className="aspect-video bg-muted/30 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div className="text-8xl mb-4">📷</div>
                  <p>Selected Photo</p>
                </div>
              </div>
              <div className="p-8 bg-card">
                <p className="font-script text-2xl text-foreground text-center">
                  {selectedPhoto.caption}
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </section>
  );
}
