"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Loader2, AlertCircle } from "lucide-react";
import { getPricing, updatePricing } from "@/app/actions";
import { Alert, AlertDescription } from "@/components/ui/alert";

type Prices = {
  futsalWeekday: number;
  futsalSaturday: number;
  cricksalWeekday: number;
  cricksalSaturday: number;
};

export function PricingManager() {
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [prices, setPrices] = useState<Prices | null>(null);

  useEffect(() => {
    getPricing().then(data => {
      setPrices(data);
      setIsLoading(false);
    });
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!prices) return;
    const { name, value } = e.target;
    // Ensure value is not empty before converting to number
    const numericValue = value === '' ? 0 : Number(value);
    setPrices(prev => ({ ...prev!, [name]: numericValue }));
  };

  const handleSave = async () => {
    if (!prices) return;
    setIsSaving(true);
    const result = await updatePricing(prices);
    setIsSaving(false);

    if (result.success) {
      toast({
        title: "Prices Updated",
        description: "The new rates have been saved and the homepage is updated.",
      });
    } else {
       toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not save the new prices.",
      });
    }
  };

  if (isLoading) {
    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Customize Pricing</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Set Your Rates</CardTitle>
                    <CardDescription>
                        Loading pricing information...
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center p-8">
                     <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </CardContent>
            </Card>
        </main>
    )
  }

  if (!prices) {
    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Customize Pricing</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Error</CardTitle>
                    <CardDescription>Could not load pricing data.</CardDescription>
                </CardHeader>
            </Card>
        </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
       <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Customize Pricing</h1>
       </div>
        <Card>
            <CardHeader>
                <CardTitle>Set Your Rates</CardTitle>
                <CardDescription>
                    Update the hourly rates for different sports and days. Click save to apply changes.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-4 mb-6">
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      These changes are for demonstration purposes and will reset if the server restarts. A database is needed for permanent storage.
                    </AlertDescription>
                  </Alert>
                </div>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
                    <Card className="p-6">
                        <CardTitle className="text-xl mb-4">Futsal</CardTitle>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="futsalWeekday">Weekday Rate (NPR/hr)</Label>
                                <Input 
                                    id="futsalWeekday"
                                    name="futsalWeekday"
                                    type="number"
                                    value={prices.futsalWeekday}
                                    onChange={handleInputChange}
                                    min="0"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="futsalSaturday">Saturday Rate (NPR/hr)</Label>
                                <Input 
                                    id="futsalSaturday"
                                    name="futsalSaturday"
                                    type="number"
                                    value={prices.futsalSaturday}
                                    onChange={handleInputChange}
                                    min="0"
                                />
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6">
                        <CardTitle className="text-xl mb-4">Cricksal</CardTitle>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="cricksalWeekday">Weekday Rate (NPR/hr)</Label>
                                <Input 
                                    id="cricksalWeekday"
                                    name="cricksalWeekday"
                                    type="number"
                                    value={prices.cricksalWeekday}
                                    onChange={handleInputChange}
                                    min="0"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cricksalSaturday">Saturday Rate (NPR/hr)</Label>
                                <Input 
                                    id="cricksalSaturday"
                                    name="cricksalSaturday"
                                    type="number"
                                    value={prices.cricksalSaturday}
                                    onChange={handleInputChange}
                                    min="0"
                                />
                            </div>
                        </div>
                    </Card>
                </div>
                <div className="mt-8 flex justify-end">
                    <Button onClick={handleSave} disabled={isSaving}>
                        {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Save Changes
                    </Button>
                </div>
            </CardContent>
        </Card>
    </main>
  );
}
