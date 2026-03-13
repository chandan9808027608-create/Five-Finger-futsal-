"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function Dashboard() {
    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Welcome to the Admin Dashboard</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is your admin dashboard. You can manage your bookings and slots from the sidebar.</p>
                </CardContent>
            </Card>
        </main>
    );
}
