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
    <section className="relative h-[60vh] min-h-[400px] md:h-[70vh] flex items-center justify-center text-center text-white">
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
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 max-w-4xl px-4">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Book Your Game Instantly – No Calls Needed!
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-primary-foreground/80 md:text-xl">
          Real-time availability for Futsal and Cricksal in Gokarneshwor, Nepal. Your next game is just a click away.
        </p>
        <div className="mt-10">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg" onClick={handleBookNowClick}>
            Book Now
          </Button>
        </div>
      </div>
    </section>
  );
}
