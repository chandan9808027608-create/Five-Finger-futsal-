"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export function SlotManager() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
       <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Manage Time Slots</h1>
       </div>
        <Card>
            <CardHeader>
                <CardTitle>Manage Slots</CardTitle>
                <CardDescription>
                    Functionality to block and unblock time slots will be available here.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-center p-8">
                     <p className="text-muted-foreground">Slot management UI will be built here.</p>
                </div>
            </CardContent>
        </Card>
    </main>
  );
}
