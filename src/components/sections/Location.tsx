import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation, Map } from "lucide-react";

export function Location() {
  const gokarneshworLocation = "https://www.google.com/maps/search/?api=1&query=Gokarneshwor,Nepal";

  return (
    <section className="py-16 sm:py-24 bg-secondary">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Find Us</h2>
          <p className="mt-4 text-lg text-muted-foreground">We're located in the heart of Gokarneshwor.</p>
        </div>
        <Card className="overflow-hidden shadow-xl">
          <CardContent className="p-0">
            <div className="grid grid-cols-1 md:grid-cols-2">
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <MapPin className="h-8 w-8 text-primary" />
                  <h3 className="text-2xl font-bold font-headline">Five Finger Futsal & Cricksal</h3>
                </div>
                <p className="text-muted-foreground text-lg mb-6">
                  Gokarneshwor, Kathmandu, Nepal
                </p>
                <Button asChild className="self-start text-base h-11">
                  <a href={gokarneshworLocation} target="_blank" rel="noopener noreferrer">
                    <Navigation className="mr-2 h-4 w-4" />
                    Get Directions
                  </a>
                </Button>
              </div>
              <div className="h-64 md:h-full bg-muted flex items-center justify-center">
                 <div className="w-full h-full bg-card/50 text-muted-foreground flex flex-col items-center justify-center gap-4">
                   <Map className="h-16 w-16 opacity-30" />
                   <p className="text-center p-4">Interactive map will be displayed here.</p>
                 </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
