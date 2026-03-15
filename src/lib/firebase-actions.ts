import { 
    collection, doc, getDoc, setDoc, addDoc, getDocs, deleteDoc,
    query, where, orderBy, serverTimestamp, Timestamp, writeBatch, Firestore, limit,getCountFromServer
} from "firebase/firestore";
import type { Booking, TimeSlot, SportType } from '@/lib/types';
import type { ImagePlaceholder } from './placeholder-images';
import { format } from 'date-fns';

type Prices = {
  futsalWeekday: number;
  futsalSaturday: number;
  cricksalWeekday: number;
  cricksalSaturday: number;
};

const defaultPrices: Prices = {
    futsalWeekday: 1000,
    futsalSaturday: 1500,
    cricksalWeekday: 1000,
    cricksalSaturday: 1500,
};

// --- Pricing Actions ---
export async function getPricing(db: Firestore): Promise<Prices> {
  const pricingRef = doc(db, 'settings', 'pricing');
  const docSnap = await getDoc(pricingRef);
  if (docSnap.exists()) {
    return docSnap.data() as Prices;
  } else {
    // If no pricing is set, initialize with default values
    await setDoc(pricingRef, defaultPrices);
    return defaultPrices;
  }
}

export async function updatePricing(db: Firestore, newPrices: Prices) {
  const pricingRef = doc(db, 'settings', 'pricing');
  await setDoc(pricingRef, newPrices);
}

// --- Gallery Actions ---
export async function getGalleryImages(db: Firestore): Promise<ImagePlaceholder[]> {
  const galleryRef = collection(db, 'gallery');
  const q = query(galleryRef, orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ImagePlaceholder));
}

export async function addGalleryImage(db: Firestore, imageData: Omit<ImagePlaceholder, 'id' | 'createdAt'>): Promise<ImagePlaceholder> {
    const galleryRef = collection(db, 'gallery');
    const docRef = await addDoc(galleryRef, {
        ...imageData,
        createdAt: serverTimestamp(),
    });
    return { id: docRef.id, ...imageData, createdAt: new Date().toISOString() };
}

export async function removeGalleryImage(db: Firestore, id: string) {
    const imageRef = doc(db, 'gallery', id);
    await deleteDoc(imageRef);
}


// --- Booking and Slot Actions ---
const generateTimeSlots = (): string[] => {
    const slots = [];
    for (let i = 6; i < 22; i++) {
        slots.push(`${String(i).padStart(2, '0')}:00`);
    }
    return slots;
};

export async function getSlotsForDate(db: Firestore, date: string): Promise<TimeSlot[]> {
  const allSlots = generateTimeSlots().map(time => ({ time, status: 'available' as const }));

  const bookingsRef = collection(db, 'bookings');
  const qBookings = query(bookingsRef, where('date', '==', date));
  
  const blockedSlotsRef = collection(db, 'blockedSlots');
  const qBlocked = query(blockedSlotsRef, where('date', '==', date));

  const [bookingsSnapshot, blockedSlotsSnapshot] = await Promise.all([
    getDocs(qBookings),
    getDocs(qBlocked)
  ]);

  const bookedTimes = new Set(bookingsSnapshot.docs.map(doc => doc.data().timeSlot));
  const blockedTimes = new Set(blockedSlotsSnapshot.docs.map(doc => doc.data().timeSlot));

  return allSlots.map(slot => {
    if (bookedTimes.has(slot.time)) {
      return { ...slot, status: 'booked' };
    }
    if (blockedTimes.has(slot.time)) {
      return { ...slot, status: 'blocked' };
    }
    return slot;
  });
}

export async function createBooking(db: Firestore, data: Omit<Booking, 'id' | 'createdAt' | 'paymentStatus' | 'price'>) {
    const prices = await getPricing(db);
    const bookingDate = new Date(data.date);
    const isSaturday = bookingDate.getDay() === 6;

    let price = 0;
    if (data.sportType === 'Futsal') {
        price = isSaturday ? prices.futsalSaturday : prices.futsalWeekday;
    } else { // Cricksal
        price = isSaturday ? prices.cricksalSaturday : prices.cricksalWeekday;
    }

    const bookingsRef = collection(db, 'bookings');
    await addDoc(bookingsRef, {
        ...data,
        price,
        paymentStatus: 'Pending',
        createdAt: serverTimestamp(),
    });
}

export async function getBookingCount(db: Firestore, phone: string): Promise<number> {
    if (!phone) return 0;
    const bookingsRef = collection(db, 'bookings');
    const q = query(
        bookingsRef, 
        where('customerPhone', '==', phone), 
        where('sportType', '==', 'Futsal')
    );
    const snapshot = await getCountFromServer(q);
    return snapshot.data().count;
}

export async function blockSlot(db: Firestore, date: string, timeSlot: string) {
    // Use a specific ID to prevent duplicate blocked slots
    const slotId = `${date}_${timeSlot.replace(':', '')}`;
    const blockedSlotRef = doc(db, 'blockedSlots', slotId);
    await setDoc(blockedSlotRef, { date, timeSlot });
}

export async function unblockSlot(db: Firestore, date: string, timeSlot: string) {
    const slotId = `${date}_${timeSlot.replace(':', '')}`;
    const blockedSlotRef = doc(db, 'blockedSlots', slotId);
    await deleteDoc(blockedSlotRef);
}


// --- Admin Dashboard Actions ---
export async function getBookings(db: Firestore): Promise<Booking[]> {
  const bookingsRef = collection(db, 'bookings');
  const q = query(bookingsRef, orderBy('date', 'desc'), orderBy('timeSlot', 'asc'));
  const querySnapshot = await getDocs(q);
  
  return querySnapshot.docs.map(doc => {
      const data = doc.data();
      return { 
          id: doc.id,
           ...data,
           // Convert Firestore Timestamp to Date string if necessary
           createdAt: data.createdAt instanceof Timestamp ? data.createdAt.toDate().toISOString() : new Date().toISOString(),
        } as Booking
    });
}

export async function getDashboardData(db: Firestore) {
    const bookingsRef = collection(db, 'bookings');
    const today = format(new Date(), 'yyyy-MM-dd');

    // Total Revenue
    const revenueQuery = query(bookingsRef, where('paymentStatus', '==', 'Paid'));
    const revenueSnapshot = await getDocs(revenueQuery);
    const totalRevenue = revenueSnapshot.docs.reduce((sum, doc) => sum + doc.data().price, 0);

    // Bookings Today
    const todayQuery = query(bookingsRef, where('date', '==', today));
    const todaySnapshot = await getCountFromServer(todayQuery);
    const bookingsToday = todaySnapshot.data().count;
    
    // Recent Bookings
    const recentQuery = query(bookingsRef, orderBy('createdAt', 'desc'), limit(5));
    const recentSnapshot = await getDocs(recentQuery);
    const recentBookings = recentSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Booking));

    return { totalRevenue, bookingsToday, recentBookings };
}
