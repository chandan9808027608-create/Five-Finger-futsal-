"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { BadgeCent, CalendarCheck } from "lucide-react";
import type { Booking } from "@/lib/types";
import { format } from "date-fns";

// Static data
const staticStats = {
    totalRevenue: 125000,
    bookingsToday: 8,
};

const staticRecentBookings: Omit<Booking, 'createdAt' | 'paymentStatus'>[] = [
    { id: '1', customerName: 'Ramesh Thapa', customerPhone: '9841000001', sportType: 'Futsal', date: new Date().toISOString(), timeSlot: '18:00', price: 2000 },
    { id: '2', customerName: 'Sita Sharma', customerPhone: '9841000002', sportType: 'Cricksal', date: new Date().toISOString(), timeSlot: '19:00', price: 2500 },
    { id: '3', customerName: 'Hari Bahadur', customerPhone: '9841000003', sportType: 'Futsal', date: new Date().toISOString(), timeSlot: '20:00', price: 2000 },
    { id: '4', customerName: 'Gita Nepali', customerPhone: '9841000004', sportType: 'Futsal', date: new Date().toISOString(), timeSlot: '09:00', price: 1500 },
    { id: '5', customerName: 'John Doe', customerPhone: '9841000005', sportType: 'Cricksal', date: new Date().toISOString(), timeSlot: '10:00', price: 1800 },
];


export function Dashboard() {
    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <BadgeCent className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">NPR {staticStats.totalRevenue.toLocaleString()}</div>
                        <p className="text-xs text-muted-foreground">All-time revenue from bookings</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bookings Today</CardTitle>
                        <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">+{staticStats.bookingsToday}</div>
                        <p className="text-xs text-muted-foreground">New bookings scheduled for today</p>
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Bookings</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Customer</TableHead>
                                    <TableHead>Sport</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Time</TableHead>
                                    <TableHead>Amount</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {staticRecentBookings.map(booking => (
                                    <TableRow key={booking.id}>
                                        <TableCell>
                                            <div className="font-medium">{booking.customerName}</div>
                                            <div className="text-sm text-muted-foreground">{booking.customerPhone}</div>
                                        </TableCell>
                                        <TableCell>{booking.sportType}</TableCell>
                                        <TableCell>{format(new Date(booking.date), "PPP")}</TableCell>
                                        <TableCell>{booking.timeSlot}</TableCell>
                                        <TableCell>NPR {booking.price.toLocaleString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
