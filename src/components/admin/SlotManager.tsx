"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { useFirestore } from '@/firebase/provider';
import { getSlotsForDate, blockSlot, unblockSlot } from '@/lib/firebase-actions';
import { type TimeSlot } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { format, addDays } from 'date-fns';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

const generateTimeSlots = () => {
  const slots = [];
  for (let i = 6; i < 22; i++) {
    slots.push(`${String(i).padStart(2, '0')}:00`);
  }
  return slots;
};

export function SlotManager() {
  const firestore = useFirestore();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingSlot, setUpdatingSlot] = useState<string | null>(null);
  const { toast } = useToast();
  const allTimeSlots = useMemo(() => generateTimeSlots(), []);

  const fetchSlots = useCallback(async (d: Date) => {
    if (!firestore) return;
    setLoading(true);
    try {
      const dateString = format(d, 'yyyy-MM-dd');
      const fetchedSlots = await getSlotsForDate(firestore, dateString);
      setSlots(fetchedSlots);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Failed to load slots.' });
    } finally {
      setLoading(false);
    }
  }, [firestore, toast]);

  useEffect(() => {
    if (date) {
      fetchSlots(date);
    }
  }, [date, fetchSlots]);

  const handleSlotClick = async (slot: TimeSlot) => {
    if (!firestore || !date || slot.status === 'booked' || updatingSlot) return;

    setUpdatingSlot(slot.time);
    const dateString = format(date, 'yyyy-MM-dd');

    try {
      if (slot.status === 'available') {
        await blockSlot(firestore, dateString, slot.time);
        toast({ title: 'Slot Blocked', description: `${slot.time} on ${format(date, 'PPP')} has been blocked.` });
      } else if (slot.status === 'blocked') {
        await unblockSlot(firestore, dateString, slot.time);
        toast({ title: 'Slot Unblocked', description: `${slot.time} on ${format(date, 'PPP')} is now available.` });
      }
      await fetchSlots(date); // Refresh slots
    } catch (error) {
      toast({ variant: 'destructive', title: 'Update failed', description: 'Could not update the slot status.' });
    } finally {
      setUpdatingSlot(null);
    }
  };

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Manage Time Slots</h1>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Block or Unblock Slots</CardTitle>
          <CardDescription>
            Select a date and click on a time slot to toggle its availability. Booked slots cannot be changed.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="md:col-span-1 flex flex-col items-center">
              <h3 className="text-xl font-semibold mb-4 font-headline text-center">Select Date</h3>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                disabled={(day) => day < addDays(new Date(), -1) || day > addDays(new Date(), 30)}
                className="rounded-md border"
              />
            </div>
            <div className="md:col-span-2">
              <h3 className="text-xl font-semibold mb-4 font-headline">
                Time Slots for {date ? format(date, 'PPP') : '...'}
              </h3>
              {loading ? (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {allTimeSlots.map(time => (
                    <div key={time} className="h-12 w-full bg-muted animate-pulse rounded-md" />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {slots.map((slot) => (
                    <AlertDialog key={slot.time}>
                      <AlertDialogTrigger asChild>
                         <Button
                          variant={slot.status === 'available' ? 'outline' : slot.status === 'blocked' ? 'destructive' : 'secondary'}
                          disabled={slot.status === 'booked' || !!updatingSlot}
                          className={cn(
                            "font-semibold text-base transition-all duration-200 relative",
                            slot.status === 'available' && "border-border text-foreground/80 hover:border-primary hover:bg-primary/10 hover:text-primary",
                            slot.status === 'booked' && "bg-muted text-muted-foreground cursor-not-allowed line-through",
                            slot.status === 'blocked' && "bg-destructive/20 text-destructive-foreground border border-destructive/50 hover:bg-destructive/30",
                          )}
                        >
                          {updatingSlot === slot.time && <Loader2 className="absolute h-5 w-5 animate-spin" />}
                          <span className={cn(updatingSlot === slot.time && 'opacity-0')}>{slot.time}</span>
                        </Button>
                      </AlertDialogTrigger>
                      {slot.status !== 'booked' && (
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Confirm Action</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to {slot.status === 'available' ? 'BLOCK' : 'UNBLOCK'} the slot for {slot.time} on {date ? format(date, 'PPP') : ''}?
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleSlotClick(slot)}>
                              {slot.status === 'available' ? 'Block Slot' : 'Unblock Slot'}
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      )}
                    </AlertDialog>
                  ))}
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
