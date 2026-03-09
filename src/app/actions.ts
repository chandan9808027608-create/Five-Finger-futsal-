"use server";

import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp, doc, deleteDoc } from 'firebase/firestore';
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
  if (!db) {
    console.error("Firestore is not initialized. Check your Firebase configuration.");
    // Return a default state to avoid breaking the UI completely
    return generateTimeSlots().map(time => ({ time, status: 'available' as const }));
  }
  try {
    const allTimeSlots = generateTimeSlots();

    // Fetch bookings
    const bookingsRef = collection(db, 'bookings');
    const qBookings = query(bookingsRef, where('date', '==', date));
    const bookingSnap = await getDocs(qBookings);
    const bookedSlots = bookingSnap.docs.map(doc => doc.data().timeSlot);

    // Fetch blocked slots
    const blockedRef = collection(db, 'blocked_slots');
    const qBlocked = query(blockedRef, where('date', '==', date));
    const blockedSnap = await getDocs(qBlocked);
    const blockedSlots = blockedSnap.docs.map(doc => doc.data().timeSlot);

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

const getPrice = (sportType: 'Futsal' | 'Cricksal', timeSlot: string): number => {
    const hour = parseInt(timeSlot.split(':')[0], 10);
    const isEvening = hour >= 18; // 6 PM or later

    if (sportType === 'Futsal') {
        return isEvening ? 2000 : 1500;
    } 
    // Cricksal
    return isEvening ? 2500 : 1800;
}

export async function createBooking(data: Omit<Booking, 'id' | 'createdAt' | 'paymentStatus' | 'price'>) {
    if (!db) {
        return { success: false, message: 'Firebase is not configured. Booking is disabled.' };
    }
    try {
        const price = getPrice(data.sportType, data.timeSlot);

        await addDoc(collection(db, 'bookings'), {
            ...data,
            price,
            paymentStatus: 'Pending',
            createdAt: serverTimestamp(),
        });

        revalidatePath('/');
        revalidatePath('/admin');
        revalidatePath('/admin/bookings');

        return { success: true, message: 'Booking confirmed! Your slot is reserved.' };
    } catch (error: any) {
        console.error("Error creating booking:", error);
        return { success: false, message: error.message || 'Failed to create booking.' };
    }
}

export async function getBookingCount(phone: string): Promise<number> {
    if (!db) {
        console.error("Firestore is not initialized. Cannot get booking count.");
        return 0;
    }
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

export async function blockSlot(date: string, timeSlot: string) {
    if (!db) {
        return { success: false, message: 'Firebase is not configured. Cannot block slot.' };
    }
    try {
        await addDoc(collection(db, 'blocked_slots'), { date, timeSlot });
        revalidatePath('/admin/block-slots');
        revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}

export async function unblockSlot(date: string, timeSlot: string) {
    if (!db) {
        return { success: false, message: 'Firebase is not configured. Cannot unblock slot.' };
    }
    try {
        const blockedRef = collection(db, 'blocked_slots');
        const q = query(blockedRef, where('date', '==', date), where('timeSlot', '==', timeSlot));
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            return { success: false, message: "Slot not found to unblock." };
        }

        const deletePromises = querySnapshot.docs.map(docSnapshot => deleteDoc(doc(db, 'blocked_slots', docSnapshot.id)));
        await Promise.all(deletePromises);
        
        revalidatePath('/admin/block-slots');
        revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}
