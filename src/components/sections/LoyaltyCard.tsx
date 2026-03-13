import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Gift } from "lucide-react";

export function LoyaltyCard() {
  return (
    <section className="py-16 sm:py-0 sm:-mt-20 z-10 relative">
      <div className="container max-w-5xl">
        <Card className="bg-gradient-to-r from-primary/90 to-primary text-primary-foreground border-0 shadow-2xl shadow-primary/20">
          <CardHeader className="flex-row items-center gap-4 pb-4">
            <div className="p-3 bg-primary-foreground/20 rounded-full">
                <Gift className="h-8 w-8 text-primary-foreground" />
            </div>
            <CardTitle className="text-2xl text-primary-foreground font-headline">Loyalty Scheme</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-medium">
              Book a Futsal game with the same phone number 5 times and get your <strong>6th booking completely free!</strong> We track your bookings automatically.
            </p>
            <p className="mt-2 text-sm text-primary-foreground/80">
              * The free booking is valid for one hour of Futsal. This offer does not apply to Cricksal.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
