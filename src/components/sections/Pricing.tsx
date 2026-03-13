import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Goal, Trophy } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function Pricing() {
  const prices = [
    {
      sport: "Futsal",
      dayRate: "NPR 1,500/hr",
      eveningRate: "NPR 2,000/hr",
      description: "Day: 6am - 6pm | Evening: 6pm - 10pm",
      icon: <Goal className="h-8 w-8 text-primary" />,
    },
    {
      sport: "Cricksal",
      dayRate: "NPR 1,800/hr",
      eveningRate: "NPR 2,500/hr",
      description: "Day: 6am - 6pm | Evening: 6pm - 10pm",
      icon: <Trophy className="h-8 w-8 text-primary" />,
    },
  ];

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-secondary">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">Simple and transparent hourly rates.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {prices.map((price) => (
            <Card key={price.sport} className="flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">{price.icon}</div>
                <CardTitle className="text-2xl font-bold font-headline">{price.sport}</CardTitle>
                <CardDescription className="text-base">{price.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-center items-center text-center">
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold">{price.dayRate}</p>
                    <p className="text-sm text-muted-foreground font-medium">Day Rate</p>
                  </div>
                  <div className="border-t border-border w-1/2 mx-auto my-4" />
                  <div>
                    <p className="text-3xl font-bold">{price.eveningRate}</p>
                    <p className="text-sm text-muted-foreground font-medium">Evening Rate</p>
                  </div>
                </div>
                 <Badge variant="secondary" className="mt-8">Pay at Venue</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
