"use client";

import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import type { Booking } from "@/lib/types";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Loader2, AlertTriangle } from "lucide-react";

export function BookingsManager() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!db) {
          setError("Firestore is not initialized. Please check your Firebase configuration.");
          setLoading(false);
          return;
      }
      setLoading(true);
      try {
        const bookingsRef = collection(db, "bookings");
        const q = query(bookingsRef, orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const bookingsData = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Booking));
        setBookings(bookingsData);
      } catch (e: any) {
        console.error("Error fetching bookings: ", e);
        setError(e.message || "Failed to fetch bookings.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, []);

  const renderContent = () => {
    if (loading) {
        return (
            <div className="flex justify-center items-center h-48">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
     if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-48 text-center">
                <AlertTriangle className="h-10 w-10 text-destructive mb-4" />
                <p className="font-semibold">An Error Occurred</p>
                <p className="text-sm text-muted-foreground">{error}</p>
            </div>
        )
    }
    if (bookings.length === 0) {
        return <p className="text-sm text-muted-foreground text-center py-8">No bookings found.</p>;
    }
    return (
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Sport</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center">Status</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {bookings.map((booking) => (
                <TableRow key={booking.id}>
                <TableCell>{format(new Date(booking.date), "PPP")}</TableCell>
                <TableCell>{booking.timeSlot}</TableCell>
                <TableCell>{booking.customerName}</TableCell>
                <TableCell>{booking.customerPhone}</TableCell>
                <TableCell>{booking.sportType}</TableCell>
                <TableCell className="text-right">NPR {booking.price.toLocaleString()}</TableCell>
                <TableCell className="text-center">
                    <Badge variant={booking.paymentStatus === 'Paid' ? 'default' : 'secondary'}>
                    {booking.paymentStatus}
                    </Badge>
                </TableCell>
                </TableRow>
            ))}
            </TableBody>
        </Table>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
       <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">All Bookings</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Booking History</CardTitle>
        </CardHeader>
        <CardContent>
          {renderContent()}
        </CardContent>
      </Card>
    </main>
  );
}
