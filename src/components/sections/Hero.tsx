'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'heroNightFutsal');

  const handleBookNowClick = () => {
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-[70vh] min-h-[500px] md:h-[80vh] flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/60 to-transparent" />
      <div className="relative z-10 max-w-5xl px-4 drop-shadow-xl">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-8xl font-headline">
          Book Your Game Instantly
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg text-primary-foreground/80 md:text-xl">
          Real-time availability for Futsal and Cricksal in Gokarneshwor, Nepal. Your next game is just a click away.
        </p>
        <div className="mt-10">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg rounded-full px-10 h-16 shadow-lg shadow-primary/30 hover:shadow-xl hover:shadow-primary/40 transition-shadow" onClick={handleBookNowClick}>
            Book Your Slot Now
          </Button>
        </div>
      </div>
    </section>
  );
}
