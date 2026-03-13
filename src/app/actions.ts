"use server";

import { db } from '@/lib/firebase';
import { collection, query, where, getDocs, addDoc, serverTimestamp, doc, deleteDoc, orderBy, Timestamp } from 'firebase/firestore';
import { revalidatePath } from 'next/cache';
import type { Booking } from '@/lib/types';
import { format, subDays } from 'date-fns';

const generateTimeSlots = () => {
    const slots = [];
    for (let i = 6; i < 22; i++) {
        slots.push(`${String(i).padStart(2, '0')}:00`);
    }
    return slots;
};

// --- Static Data for Fallback ---
const staticBookings: (Omit<Booking, 'createdAt'> & {createdAt?: Timestamp})[] = [
    { id: '1', date: format(new Date(), "yyyy-MM-dd"), timeSlot: '18:00', customerName: 'Ramesh Thapa', customerPhone: '9841000001', sportType: 'Futsal', price: 2000, paymentStatus: 'Paid' },
    { id: '2', date: format(new Date(), "yyyy-MM-dd"), timeSlot: '19:00', customerName: 'Sita Sharma', customerPhone: '9841000002', sportType: 'Cricksal', price: 2500, paymentStatus: 'Pending' },
    { id: '3', date: format(subDays(new Date(), 1), "yyyy-MM-dd"), timeSlot: '20:00', customerName: 'Hari Bahadur', customerPhone: '9841000003', sportType: 'Futsal', price: 2000, paymentStatus: 'Paid' },
    { id: '4', date: format(subDays(new Date(), 1), "yyyy-MM-dd"), timeSlot: '09:00', customerName: 'Gita Nepali', customerPhone: '9841000004', sportType: 'Futsal', price: 1500, paymentStatus: 'Paid' },
    { id: '5', date: format(subDays(new Date(), 2), "yyyy-MM-dd"), timeSlot: '10:00', customerName: 'John Doe', customerPhone: '9841000005', sportType: 'Cricksal', price: 1800, paymentStatus: 'Pending' },
    { id: '6', date: format(subDays(new Date(), 3), "yyyy-MM-dd"), timeSlot: '14:00', customerName: 'Jane Smith', customerPhone: '9841000006', sportType: 'Futsal', price: 1500, paymentStatus: 'Paid' },
].map(b => ({ ...b, createdAt: Timestamp.fromDate(new Date(b.date)) }));

const staticRecentBookings: Omit<Booking, 'createdAt' | 'paymentStatus'>[] = [
    { id: '1', customerName: 'Ramesh Thapa', customerPhone: '9841000001', sportType: 'Futsal', date: new Date().toISOString(), timeSlot: '18:00', price: 2000 },
    { id: '2', customerName: 'Sita Sharma', customerPhone: '9841000002', sportType: 'Cricksal', date: new Date().toISOString(), timeSlot: '19:00', price: 2500 },
    { id: '3', customerName: 'Hari Bahadur', customerPhone: '9841000003', sportType: 'Futsal', date: new Date().toISOString(), timeSlot: '20:00', price: 2000 },
];

const staticDashboardData = {
    totalRevenue: 125000,
    bookingsToday: 8,
    recentBookings: staticRecentBookings
};
// --- End Static Data ---


export async function getSlotsForDate(date: string) {
  if (!db) {
    return generateTimeSlots().map(time => ({ time, status: 'available' as const }));
  }
  try {
    const allTimeSlots = generateTimeSlots();
    const bookingsRef = collection(db, 'bookings');
    const qBookings = query(bookingsRef, where('date', '==', date));
    const bookingSnap = await getDocs(qBookings);
    const bookedSlots = bookingSnap.docs.map(doc => doc.data().timeSlot);

    const blockedRef = collection(db, 'blocked_slots');
    const qBlocked = query(blockedRef, where('date', '==', date));
    const blockedSnap = await getDocs(qBlocked);
    const blockedSlots = blockedSnap.docs.map(doc => doc.data().timeSlot);

    return allTimeSlots.map(time => {
      const isBooked = bookedSlots.includes(time);
      const isBlocked = blockedSlots.includes(time);
      let status: 'available' | 'booked' | 'blocked' = 'available';
      if (isBooked) status = 'booked';
      if (isBlocked) status = 'blocked';
      return { time, status };
    });
  } catch (error) {
    return generateTimeSlots().map(time => ({ time, status: 'available' as const }));
  }
}

const getPrice = (sportType: 'Futsal' | 'Cricksal', timeSlot: string): number => {
    const hour = parseInt(timeSlot.split(':')[0], 10);
    const isEvening = hour >= 18;
    if (sportType === 'Futsal') return isEvening ? 2000 : 1500;
    return isEvening ? 2500 : 1800;
}

export async function createBooking(data: Omit<Booking, 'id' | 'createdAt' | 'paymentStatus' | 'price'>) {
    if (!db) {
        return { success: true, message: 'Booking confirmed (Demo)! Your slot is reserved.' };
    }
    try {
        const price = getPrice(data.sportType, data.timeSlot);
        await addDoc(collection(db, 'bookings'), { ...data, price, paymentStatus: 'Pending', createdAt: serverTimestamp() });
        revalidatePath('/'); revalidatePath('/admin'); revalidatePath('/admin/bookings');
        return { success: true, message: 'Booking confirmed! Your slot is reserved.' };
    } catch (error: any) {
        return { success: false, message: error.message || 'Failed to create booking.' };
    }
}

export async function getBookingCount(phone: string): Promise<number> {
    if (!db) return 0;
    if (!phone || !/^\d{7,10}$/.test(phone)) return 0;
    try {
        const q = query(collection(db, 'bookings'), where('customerPhone', '==', phone), where('sportType', '==', 'Futsal'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.size;
    } catch (error) {
        return 0;
    }
}

export async function blockSlot(date: string, timeSlot: string) {
    if (!db) return { success: true };
    try {
        await addDoc(collection(db, 'blocked_slots'), { date, timeSlot });
        revalidatePath('/admin/block-slots'); revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}

export async function unblockSlot(date: string, timeSlot: string) {
    if (!db) return { success: true };
    try {
        const q = query(collection(db, 'blocked_slots'), where('date', '==', date), where('timeSlot', '==', timeSlot));
        const querySnapshot = await getDocs(q);
        if (querySnapshot.empty) return { success: false, message: "Slot not found to unblock." };
        const deletePromises = querySnapshot.docs.map(docSnapshot => deleteDoc(doc(db, 'blocked_slots', docSnapshot.id)));
        await Promise.all(deletePromises);
        revalidatePath('/admin/block-slots'); revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        return { success: false, message: error.message };
    }
}

export async function getBookings(): Promise<Booking[]> {
    if (!db) {
        // @ts-ignore
        return staticBookings;
    }
    try {
        const bookingsRef = collection(db, "bookings");
        const q = query(bookingsRef, orderBy("date", "desc"), orderBy("timeSlot", "asc"));
        const snapshot = await getDocs(q);
        if (snapshot.empty) return [];
        return snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Booking));
    } catch (error) {
        return [];
    }
}

export async function getDashboardData() {
    if (!db) {
        return staticDashboardData;
    }
    try {
        const bookingsRef = collection(db, "bookings");
        const today = format(new Date(), 'yyyy-MM-dd');
        
        // Total Revenue
        const allBookingsSnap = await getDocs(bookingsRef);
        const totalRevenue = allBookingsSnap.docs.reduce((acc, doc) => acc + (doc.data().price || 0), 0);
        
        // Bookings Today
        const todayQuery = query(bookingsRef, where('date', '==', today));
        const todayBookingsSnap = await getDocs(todayQuery);
        const bookingsToday = todayBookingsSnap.size;

        // Recent Bookings
        const recentQuery = query(bookingsRef, orderBy('createdAt', 'desc'), where('createdAt', '!=', null));
        const recentBookingsSnap = await getDocs(recentQuery);
        const recentBookings = recentBookingsSnap.docs.slice(0, 5).map(d => ({id: d.id, ...d.data()}) as Omit<Booking, 'createdAt' | 'paymentStatus'>);
        
        return {
            totalRevenue,
            bookingsToday,
            recentBookings
        }

    } catch (error) {
        return { totalRevenue: 0, bookingsToday: 0, recentBookings: [] };
    }
}