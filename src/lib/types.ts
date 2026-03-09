import type { Timestamp } from 'firebase/firestore';

export type SportType = 'Futsal' | 'Cricksal';

export interface Booking {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
  sportType: SportType;
  customerName: string;
  customerPhone: string;
  paymentStatus: 'Pending' | 'Paid';
  price: number;
  createdAt: Timestamp;
}

export interface BlockedSlot {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm
}

export type SlotStatus = 'available' | 'booked' | 'blocked';

export interface TimeSlot {
  time: string;
  status: SlotStatus;
}
