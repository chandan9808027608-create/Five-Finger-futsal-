import { Header } from "@/components/shared/Header";
import { Footer } from "@/components/shared/Footer";
import { Hero } from "@/components/sections/Hero";
import { BookingSection } from "@/components/sections/BookingSection";
import { Pricing } from "@/components/sections/Pricing";
import { Gallery } from "@/components/sections/Gallery";
import { Location } from "@/components/sections/Location";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { LoyaltyCard } from "@/components/sections/LoyaltyCard";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        <Hero />
        <LoyaltyCard />
        <BookingSection />
        <Pricing />
        <Gallery />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
