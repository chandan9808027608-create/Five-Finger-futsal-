"use server";

import { revalidatePath } from 'next/cache';
import type { Booking, TimeSlot } from '@/lib/types';
import { format } from 'date-fns';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

// This is a temporary in-memory store. In a real app, this would be a database.
// It will reset when the server restarts.
let pricesStore = {
  futsalWeekday: 1000,
  futsalSaturday: 1500,
  cricksalWeekday: 1000,
  cricksalSaturday: 1500,
};

let galleryImagesStore: ImagePlaceholder[] = PlaceHolderImages.filter(p => p.id.startsWith('gallery'));

export async function getPricing() {
  // In a real app, you'd fetch this from a database.
  return pricesStore;
}

export async function updatePricing(newPrices: typeof pricesStore) {
  // In a real app, you'd save this to a database.
  pricesStore = newPrices;
  revalidatePath('/'); // Revalidate the homepage to show new prices
  revalidatePath('/admin/pricing');
  return { success: true };
}

// Gallery Actions
export async function getGalleryImages() {
  return galleryImagesStore;
}

export async function addGalleryImage(imageData: { imageUrl: string, description: string, imageHint: string }) {
    const newImage: ImagePlaceholder = {
        id: `gallery_${Date.now()}`, // simple unique id
        ...imageData,
    };
    galleryImagesStore.unshift(newImage); // Add to the beginning
    revalidatePath('/');
    revalidatePath('/admin/gallery');
    return { success: true, image: newImage };
}

export async function removeGalleryImage(id: string) {
    galleryImagesStore = galleryImagesStore.filter(image => image.id !== id);
    revalidatePath('/');
    revalidatePath('/admin/gallery');
    return { success: true };
}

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
