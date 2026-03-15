"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Loader2, DollarSign, CalendarCheck } from "lucide-react";
import { useFirestore } from "@/firebase/provider";
import { getDashboardData } from "@/lib/firebase-actions";
import { type Booking } from "@/lib/types";
import { format } from 'date-fns';

type DashboardData = {
    totalRevenue: number;
    bookingsToday: number;
    recentBookings: Booking[];
}

export function Dashboard() {
    const firestore = useFirestore();
    const [data, setData] = useState<DashboardData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (firestore) {
            getDashboardData(firestore).then(dashboardData => {
                setData(dashboardData);
                setLoading(false);
            });
        }
    }, [firestore]);

    if (loading) {
        return (
            <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                <div className="flex justify-center items-center h-64">
                    <Loader2 className="h-10 w-10 animate-spin text-primary" />
                </div>
            </main>
        )
    }
    
    if (!data) {
        return <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6"><p>Could not load dashboard data.</p></main>;
    }


    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <DollarSign className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">NPR {data.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">from all paid bookings</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bookings Today</CardTitle>
                        <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{data.bookingsToday}</div>
                        <p className="text-xs text-muted-foreground">slots booked for today</p>
                    </CardContent>
                </Card>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Bookings</CardTitle>
                    <CardDescription>The last 5 bookings made.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Customer</TableHead>
                                <TableHead>Date</TableHead>
                                <TableHead>Time</TableHead>
                                <TableHead className="text-right">Price</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {data.recentBookings.length > 0 ? data.recentBookings.map(booking => (
                                <TableRow key={booking.id}>
                                    <TableCell>
                                        <div className="font-medium">{booking.customerName}</div>
                                        <div className="text-sm text-muted-foreground">{booking.customerPhone}</div>
                                    </TableCell>
                                    <TableCell>{format(new Date(booking.date), 'PPP')}</TableCell>
                                    <TableCell>{booking.timeSlot}</TableCell>
                                    <TableCell className="text-right">NPR {booking.price.toLocaleString()}</TableCell>
                                </TableRow>
                            )) : (
                                <TableRow>
                                    <TableCell colSpan={4} className="text-center h-24">No recent bookings.</TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </main>
    );
}
