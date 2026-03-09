"use server";

import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import type { Booking } from '@/lib/types';

const generateTimeSlots = () => {
    const slots = [];
    for (let i = 6; i < 22; i++) {
        slots.push(`${String(i).padStart(2, '0')}:00`);
    }
    return slots;
};

export async function getSlotsForDate(date: string) {
  try {
    const allTimeSlots = generateTimeSlots();

    const bookingsRef = collection(db, 'bookings');
    const qBookings = query(bookingsRef, where('date', '==', date));
    const bookingSnap = await getDocs(qBookings);
    const bookedSlots = bookingSnap.docs.map(doc => doc.data().timeSlot);

    // In a real app, you'd also fetch blocked slots
    const blockedSlots: string[] = [];

    const slots = allTimeSlots.map(time => {
      const isBooked = bookedSlots.includes(time);
      const isBlocked = blockedSlots.includes(time);
      let status: 'available' | 'booked' | 'blocked' = 'available';
      if (isBooked) status = 'booked';
      if (isBlocked) status = 'blocked';
      return { time, status };
    });

    return slots;
  } catch (error) {
    console.error('Error getting slots:', error);
    // In case of an error, return all slots as available to not block booking,
    // but log the error for debugging.
    return generateTimeSlots().map(time => ({ time, status: 'available' }));
  }
}

export async function createBooking(data: Omit<Booking, 'id' | 'createdAt' | 'paymentStatus'>) {
    try {
        await addDoc(collection(db, 'bookings'), {
            ...data,
            paymentStatus: 'Pending',
            createdAt: serverTimestamp(),
        });

        revalidatePath('/'); // Revalidate the homepage to show updated slots

        return { success: true, message: 'Booking confirmed! Your slot is reserved.' };
    } catch (error: any) {
        console.error("Error creating booking:", error);
        return { success: false, message: error.message || 'Failed to create booking.' };
    }
}

export async function getBookingCount(phone: string): Promise<number> {
    if (!phone || !/^\d{7,10}$/.test(phone)) {
        return 0;
    }
    try {
        const bookingsRef = collection(db, 'bookings');
        // We only count 'Futsal' bookings for the scheme.
        const q = query(bookingsRef, where('customerPhone', '==', phone), where('sportType', '==', 'Futsal'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.size;
    } catch (error) {
        console.error('Error getting booking count:', error);
        return 0;
    }
}
