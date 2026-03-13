"use client";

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
import { format, subDays } from "date-fns";
import type { Booking } from "@/lib/types";

// Static data
const staticBookings: (Omit<Booking, 'createdAt'>)[] = [
    { id: '1', date: format(new Date(), "yyyy-MM-dd"), timeSlot: '18:00', customerName: 'Ramesh Thapa', customerPhone: '9841000001', sportType: 'Futsal', price: 2000, paymentStatus: 'Paid' },
    { id: '2', date: format(new Date(), "yyyy-MM-dd"), timeSlot: '19:00', customerName: 'Sita Sharma', customerPhone: '9841000002', sportType: 'Cricksal', price: 2500, paymentStatus: 'Pending' },
    { id: '3', date: format(subDays(new Date(), 1), "yyyy-MM-dd"), timeSlot: '20:00', customerName: 'Hari Bahadur', customerPhone: '9841000003', sportType: 'Futsal', price: 2000, paymentStatus: 'Paid' },
    { id: '4', date: format(subDays(new Date(), 1), "yyyy-MM-dd"), timeSlot: '09:00', customerName: 'Gita Nepali', customerPhone: '9841000004', sportType: 'Futsal', price: 1500, paymentStatus: 'Paid' },
    { id: '5', date: format(subDays(new Date(), 2), "yyyy-MM-dd"), timeSlot: '10:00', customerName: 'John Doe', customerPhone: '9841000005', sportType: 'Cricksal', price: 1800, paymentStatus: 'Pending' },
    { id: '6', date: format(subDays(new Date(), 3), "yyyy-MM-dd"), timeSlot: '14:00', customerName: 'Jane Smith', customerPhone: '9841000006', sportType: 'Futsal', price: 1500, paymentStatus: 'Paid' },
];


export function BookingsManager() {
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
              {staticBookings.map((booking) => (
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
        </CardContent>
      </Card>
    </main>
  );
}
