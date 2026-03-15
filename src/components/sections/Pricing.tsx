"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Goal, Trophy, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { getPricing } from "@/lib/firebase-actions";
import { useFirestore } from '@/firebase/provider';

type Prices = {
    futsalWeekday: number;
    futsalSaturday: number;
    cricksalWeekday: number;
    cricksalSaturday: number;
};

export function Pricing() {
  const firestore = useFirestore();
  const [currentPrices, setCurrentPrices] = useState<Prices | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (firestore) {
      getPricing(firestore).then(prices => {
        setCurrentPrices(prices);
        setLoading(false);
      });
    }
  }, [firestore]);

  const priceData = currentPrices ? [
    {
      sport: "Futsal",
      weekdayRate: `NPR ${currentPrices.futsalWeekday.toLocaleString()}/hr`,
      saturdayRate: `NPR ${currentPrices.futsalSaturday.toLocaleString()}/hr`,
      description: "Weekday vs. Saturday rates.",
      icon: <Goal className="h-8 w-8 text-primary" />,
    },
    {
      sport: "Cricksal",
      weekdayRate: `NPR ${currentPrices.cricksalWeekday.toLocaleString()}/hr`,
      saturdayRate: `NPR ${currentPrices.cricksalSaturday.toLocaleString()}/hr`,
      description: "Weekday vs. Saturday rates.",
      icon: <Trophy className="h-8 w-8 text-primary" />,
    },
  ] : [];

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-secondary">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Our Pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">Simple and transparent hourly rates.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {loading ? (
             <Card className="md:col-span-2 flex justify-center items-center p-10">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
             </Card>
          ) : priceData.map((price) => (
            <Card key={price.sport} className="flex flex-col transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
              <CardHeader className="items-center text-center">
                <div className="p-4 bg-primary/10 rounded-full mb-4">{price.icon}</div>
                <CardTitle className="text-2xl font-bold font-headline">{price.sport}</CardTitle>
                <CardDescription className="text-base">{price.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-center items-center text-center">
                <div className="space-y-4">
                  <div>
                    <p className="text-3xl font-bold">{price.weekdayRate}</p>
                    <p className="text-sm text-muted-foreground font-medium">Weekdays (Sun-Fri)</p>
                  </div>
                  <div className="border-t border-border w-1/2 mx-auto my-4" />
                  <div>
                    <p className="text-3xl font-bold">{price.saturdayRate}</p>
                    <p className="text-sm text-muted-foreground font-medium">Saturdays</p>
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
