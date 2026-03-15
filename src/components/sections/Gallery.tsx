"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { getGalleryImages } from '@/lib/firebase-actions';
import { useFirestore } from '@/firebase/provider';
import { Skeleton } from '../ui/skeleton';
import { ImagePlaceholder } from '@/lib/placeholder-images';

export function Gallery() {
  const firestore = useFirestore();
  const [galleryImages, setGalleryImages] = useState<ImagePlaceholder[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (firestore) {
      getGalleryImages(firestore)
        .then(setGalleryImages)
        .finally(() => setIsLoading(false));
    } else {
        // Fallback for when firestore is not ready
        setIsLoading(false);
    }
  }, [firestore]);

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Facility</h2>
          <p className="mt-4 text-lg text-muted-foreground">Take a glimpse of where you'll be playing.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {isLoading ? (
            [...Array(4)].map((_, i) => (
                <Card key={i} className={cn("shadow-lg overflow-hidden border-0")}>
                    <CardContent className="p-0">
                        <Skeleton className="aspect-w-16 aspect-h-9 h-full w-full" />
                    </CardContent>
                </Card>
            ))
          ) : galleryImages.length > 0 ? (
            galleryImages.map((image) => (
              <Card key={image.id} className={cn("shadow-lg overflow-hidden border-0")}>
                <CardContent className="p-0">
                  <div className="aspect-w-16 aspect-h-9">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      width={800}
                      height={600}
                      className="object-cover w-full h-full transition-transform duration-300 hover:scale-105"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
             <p className="col-span-full text-center text-muted-foreground">No images in the gallery yet.</p>
          )}
        </div>
      </div>
    </section>
  );
}
