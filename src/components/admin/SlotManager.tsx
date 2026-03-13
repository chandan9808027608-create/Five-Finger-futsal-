"use client";

import { useState, useEffect, useMemo } from 'react';
import { format, addDays } from 'date-fns';
import { Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import type { TimeSlot } from '@/lib/types';
import { Card, CardContent } from '../ui/card';

// This is now a local simulation. The real app uses server actions.
const generateTimeSlotsForDate = (date: Date): TimeSlot[] => {
  const slots = [];
  // Use a simple hash of the date to make the demo data pseudo-random but consistent
  const dayOfMonth = date.getDate();
  for (let i = 6; i < 22; i++) {
    const time = `${String(i).padStart(2, '0')}:00`;
    let status: 'available' | 'booked' | 'blocked' = 'available';

    // Make some slots consistently booked or blocked for demo purposes
    if ((dayOfMonth + i) % 7 === 0) {
      status = 'booked';
    } else if ((dayOfMonth + i) % 11 === 0) {
      status = 'blocked';
    }

    slots.push({ time, status });
  }
  return slots;
};

export function SlotManager() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingSlot, setUpdatingSlot] = useState<string | null>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    if (!date) return;
    setLoading(true);
    // Simulate fetching data for the selected date
    setTimeout(() => {
      const generatedSlots = generateTimeSlotsForDate(date); 
      setSlots(generatedSlots);
      setLoading(false);
    }, 500);
  }, [date]);

  const handleSlotClick = async (slot: TimeSlot) => {
    if (!date) return;
    setUpdatingSlot(slot.time);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 300));

    if (slot.status === 'available') {
        toast({ title: "Slot Blocked", description: `Slot ${slot.time} on ${format(date, "PPP")} has been blocked.` });
        setSlots(prevSlots => prevSlots.map(s => s.time === slot.time ? {...s, status: 'blocked'} : s));
    } else if (slot.status === 'blocked') {
        toast({ title: "Slot Unblocked", description: `Slot ${slot.time} on ${format(date, "PPP")} is now available.` });
        setSlots(prevSlots => prevSlots.map(s => s.time === slot.time ? {...s, status: 'available'} : s));
    }
    
    setUpdatingSlot(null);
  };

  const allTimeSlots = useMemo(() => {
    const slots = [];
    for (let i = 6; i < 22; i++) slots.push(`${String(i).padStart(2, '0')}:00`);
    return slots;
  }, []);

  const availableSlotsCount = slots.filter(s => s.status === 'available').length;

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
       <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Manage Time Slots</h1>
       </div>

        <Card className="p-4 sm:p-8">
            <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    <div className="md:col-span-1 flex flex-col items-center">
                    <h3 className="text-xl font-semibold mb-4 font-headline">1. Select Date</h3>
                    <Popover>
                        <PopoverTrigger asChild>
                        <Button
                            variant={"outline"}
                            className={cn(
                            "w-[280px] justify-start text-left font-normal text-base",
                            !date && "text-muted-foreground"
                            )}
                        >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(day) => day < addDays(new Date(), -1)}
                            initialFocus
                        />
                        </PopoverContent>
                    </Popover>
                    </div>

                    <div className="md:col-span-2">
                    <div className='flex justify-between items-baseline mb-4'>
                        <h3 className="text-xl font-semibold font-headline">2. Select Slot to Block/Unblock</h3>
                        <p className="text-sm text-muted-foreground">
                            {date ? `${availableSlotsCount} slots available on ${format(date, "MMMM d")}` : 'Select a date to see slots'}
                        </p>
                    </div>
                    {loading && !updatingSlot ? (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {allTimeSlots.map(time => (
                            <div key={time} className="h-12 w-full bg-muted/50 animate-pulse rounded-md" />
                        ))}
                        </div>
                    ) : (
                        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {slots.map((slot) => (
                            <Button
                            key={slot.time}
                            variant={slot.status === 'available' ? 'outline' : slot.status === 'blocked' ? 'destructive' : 'secondary'}
                            onClick={() => handleSlotClick(slot)}
                            disabled={slot.status === 'booked' || !!updatingSlot}
                            className={cn(
                                "font-semibold text-base transition-all",
                                slot.status === 'available' && "border-primary/50 text-primary/90 hover:bg-primary/80 hover:text-primary-foreground hover:border-primary hover:scale-105",
                                slot.status === 'booked' && "bg-muted text-muted-foreground cursor-not-allowed line-through",
                                slot.status === 'blocked' && "bg-destructive text-destructive-foreground hover:bg-destructive/80"
                            )}
                            >
                            {updatingSlot === slot.time ? <Loader2 className="h-4 w-4 animate-spin" /> : slot.time}
                            </Button>
                        ))}
                        </div>
                    )}
                    <div className="flex flex-wrap items-center space-x-4 mt-6 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-destructive/80"></div><span>Blocked</span></div>
                            <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full bg-muted"></div><span className='line-through'>Booked</span></div>
                            <div className="flex items-center space-x-2"><div className="w-3 h-3 rounded-full border border-primary/50"></div><span>Available</span></div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </main>
  );
}
