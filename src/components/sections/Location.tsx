import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Navigation } from "lucide-react";

export function Location() {
  const gokarneshworLocation = "https://maps.app.goo.gl/R4kS7FwdtPLHYiB16";
  const mapEmbedUrl = `https://maps.google.com/maps?q=Gokarneshwor%2C%20Kathmandu%2C%20Nepal&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  return (
    <section id="location" className="py-16 sm:py-24 bg-secondary">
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
              <div className="h-80 md:h-full bg-muted">
                 <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Five Finger Futsal & Cricksal Location"
                ></iframe>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
