"use server";

import { revalidatePath } from 'next/cache';
import type { Booking, TimeSlot } from '@/lib/types';
import { format } from 'date-fns';

const generateTimeSlots = () => {
    const slots = [];
    for (let i = 6; i < 22; i++) {
        slots.push(`${String(i).padStart(2, '0')}:00`);
    }
    return slots;
};

// This is a reset version of the actions file.
// All functions return static or empty data and do not interact with a database.
// This ensures the application is stable and can be built upon.

export async function getSlotsForDate(date: string): Promise<TimeSlot[]> {
  // Return all slots as available for demonstration purposes.
  return generateTimeSlots().map(time => ({ time, status: 'available' as const }));
}

export async function createBooking(data: Omit<Booking, 'id' | 'createdAt' | 'paymentStatus' | 'price'>) {
    // Simulate a successful booking without database interaction.
    revalidatePath('/');
    return { success: true, message: 'Booking confirmed (Demo)! Your slot is reserved.' };
}

export async function getBookingCount(phone: string): Promise<number> {
    // Simulate a user with 2 previous bookings.
    if (!phone) return 0;
    return 2;
}

export async function blockSlot(date: string, timeSlot: string) {
    // Simulate a successful action.
    revalidatePath('/');
    return { success: true };
}

export async function unblockSlot(date: string, timeSlot: string) {
    // Simulate a successful action.
    revalidatePath('/');
    return { success: true };
}

export async function getBookings(): Promise<Booking[]> {
    // Return an empty array as there are no bookings in the simulated environment.
    return [];
}

export async function getDashboardData() {
    // Return zeroed-out data for the dashboard.
    return {
        totalRevenue: 0,
        bookingsToday: 0,
        recentBookings: []
    };
}
