"use client";

import { useEffect, useState } from "react";
import { collection, query, where, getDocs, orderBy, limit } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Booking } from "@/lib/types";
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
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Loader2, BadgeCent, CalendarCheck, AlertTriangle } from "lucide-react";
import { useAuth } from "@/context/AuthProvider";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";


interface DashboardStats {
    totalRevenue: number;
    bookingsToday: number;
}

export function Dashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState<DashboardStats>({ totalRevenue: 0, bookingsToday: 0 });
    const [recentBookings, setRecentBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            if (!db) {
                setError("Firestore is not configured. Live data is unavailable.");
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);
            try {
                const bookingsRef = collection(db, "bookings");

                const allBookingsSnap = await getDocs(bookingsRef);
                const totalRevenue = allBookingsSnap.docs.reduce((acc, doc) => acc + (doc.data().price || 0), 0);

                const today = format(new Date(), "yyyy-MM-dd");
                const todayQuery = query(bookingsRef, where("date", "==", today));
                const todayBookingsSnap = await getDocs(todayQuery);
                const bookingsToday = todayBookingsSnap.size;
                
                setStats({ totalRevenue, bookingsToday });

                const recentQuery = query(bookingsRef, orderBy("createdAt", "desc"), limit(5));
                const recentBookingsSnap = await getDocs(recentQuery);
                const recentData = recentBookingsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));
                setRecentBookings(recentData);

            } catch (e: any) {
                console.error("Error fetching dashboard data: ", e);
                setError(e.message || "Failed to fetch dashboard data.");
            } finally {
                setLoading(false);
            }
        };
        if (user) {
            fetchDashboardData();
        } else {
            setLoading(false);
        }
    }, [user]);

    return (
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <div className="flex items-center">
                <h1 className="text-lg font-semibold md:text-2xl">Dashboard</h1>
            </div>

            {error && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Data Source Error</AlertTitle>
                    <AlertDescription>
                        {error}
                    </AlertDescription>
                </Alert>
            )}

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                        <BadgeCent className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                            <>
                                <div className="text-2xl font-bold">NPR {stats.totalRevenue.toLocaleString()}</div>
                                <p className="text-xs text-muted-foreground">All-time revenue from bookings</p>
                            </>
                        )}
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Bookings Today</CardTitle>
                        <CalendarCheck className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                             <>
                                <div className="text-2xl font-bold">+{stats.bookingsToday}</div>
                                <p className="text-xs text-muted-foreground">New bookings scheduled for today</p>
                            </>
                        )}
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Recent Bookings</CardTitle>
                    </CardHeader>
                    <CardContent>
                        {loading ? <div className="text-center p-8"><Loader2 className="h-6 w-6 animate-spin mx-auto" /></div> : recentBookings.length === 0 ? <p className="text-sm text-muted-foreground text-center py-8">No recent bookings found.</p> : (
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
                                    {recentBookings.map(booking => (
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
                        )}
                    </CardContent>
                </Card>
            </div>
        </main>
    )
}
