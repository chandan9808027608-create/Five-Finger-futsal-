"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { format, addDays } from 'date-fns';
import { Calendar as CalendarIcon, Loader2, ArrowRight, PartyPopper } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import type { TimeSlot, SportType } from '@/lib/types';
import { Card, CardContent } from '../ui/card';
import { getSlotsForDate, createBooking, getBookingCount } from '@/lib/firebase-actions';
import { useFirestore } from '@/firebase/provider';


const BookingFormSchema = z.object({
  customerName: z.string().min(2, { message: "Name must be at least 2 characters." }),
  customerPhone: z.string().regex(/^\d{7,10}$/, { message: "Please enter a valid phone number." }),
  sportType: z.enum(["Futsal", "Cricksal"], { required_error: "You need to select a sport." }),
  date: z.string(),
  timeSlot: z.string(),
});

const generateTimeSlots = () => {
  const slots = [];
  for (let i = 6; i < 22; i++) {
    slots.push(`${String(i).padStart(2, '0')}:00`);
  }
  return slots;
};

export function BookingSection() {
  const firestore = useFirestore();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const { toast } = useToast();
  const allTimeSlots = useMemo(() => generateTimeSlots(), []);
  const [bookingCount, setBookingCount] = useState(0);
  const [isCheckingCount, setIsCheckingCount] = useState(false);
  
  const form = useForm<z.infer<typeof BookingFormSchema>>({
    resolver: zodResolver(BookingFormSchema),
    defaultValues: { sportType: "Futsal" },
  });
  
  const watchedPhone = form.watch('customerPhone');

  useEffect(() => {
    if (!firestore) return;
    const handler = setTimeout(() => {
        if (watchedPhone && /^\d{7,10}$/.test(watchedPhone)) {
            setIsCheckingCount(true);
            getBookingCount(firestore, watchedPhone)
                .then(setBookingCount)
                .finally(() => setIsCheckingCount(false));
        } else {
            setBookingCount(0);
        }
    }, 500);

    return () => {
        clearTimeout(handler);
    };
  }, [watchedPhone, firestore]);
  
  const fetchSlots = useCallback(() => {
    if (date && firestore) {
      setLoading(true);
      const dateString = format(date, 'yyyy-MM-dd');
      getSlotsForDate(firestore, dateString)
        .then(setSlots)
        .catch(() => toast({ variant: "destructive", title: "Failed to load slots." }))
        .finally(() => setLoading(false));
    }
  }, [date, firestore, toast]);

  useEffect(() => {
    fetchSlots();
  }, [fetchSlots]);

  const handleSlotClick = (slot: TimeSlot) => {
    if (slot.status === 'available' && date) {
      setSelectedSlot(slot.time);
      form.reset({
        sportType: "Futsal",
        customerName: "",
        customerPhone: "",
        date: format(date, 'yyyy-MM-dd'),
        timeSlot: slot.time
      });
      setIsDialogOpen(true);
    }
  };

  async function onSubmit(data: z.infer<typeof BookingFormSchema>) {
    if (!firestore) {
        toast({ variant: "destructive", title: "Database not connected." });
        return;
    }
    
    if (bookingCount >= 5 && data.sportType === 'Futsal') {
      toast({
        title: "Congratulations! 🎉",
        description: "You've earned a free Futsal game! Please contact us directly to redeem your free slot.",
        duration: 10000,
      });
      setIsDialogOpen(false);
      return; 
    }

    try {
        await createBooking(firestore, data);
        toast({
            title: "Booking Successful!",
            description: "Your slot has been reserved. Payment can be made at the venue.",
        });
        setIsDialogOpen(false);
        fetchSlots(); // Refresh slots
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: "Booking Failed",
            description: error.message || "Could not create your booking.",
        });
    }
  }

  const availableSlotsCount = slots.filter(s => s.status === 'available').length;

  return (
    <section id="booking-section" className="py-16 sm:py-24 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">Book Your Slot</h2>
          <p className="mt-4 text-lg text-muted-foreground">Select a date and choose an available time.</p>
        </div>

        <Card className="p-4 sm:p-8 shadow-lg transition-all duration-300 hover:shadow-primary/10 hover:shadow-2xl border-transparent hover:border-primary/20">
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
                    disabled={(day) => day < addDays(new Date(), -1) || day > addDays(new Date(), 30)}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="md:col-span-2">
              <div className='flex justify-between items-baseline mb-4'>
                  <h3 className="text-xl font-semibold font-headline">2. Select Time Slot</h3>
                  <p className="text-sm text-muted-foreground">
                    {date ? `${availableSlotsCount} slots available on ${format(date, "MMMM d")}` : 'Select a date to see slots'}
                  </p>
              </div>
              {(loading || !firestore) ? (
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
                      variant={slot.status === 'available' ? 'outline' : 'secondary'}
                      onClick={() => handleSlotClick(slot)}
                      disabled={slot.status !== 'available'}
                      className={cn(
                        "font-semibold text-base transition-all duration-200",
                        slot.status === 'available' && "border-border text-foreground/80 hover:border-primary hover:bg-primary/10 hover:text-primary hover:shadow-lg hover:shadow-primary/20 hover:scale-105",
                        slot.status === 'booked' && "bg-muted text-muted-foreground cursor-not-allowed line-through",
                        slot.status === 'blocked' && "bg-destructive/20 text-destructive-foreground cursor-not-allowed"
                      )}
                    >
                      {slot.time}
                    </Button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Card>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-headline">Confirm Your Booking</DialogTitle>
              <DialogDescription>
                You are booking for {selectedSlot} on {date ? format(date, "PPP") : ""}. Fill in your details below.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 py-4">
                <FormField
                  control={form.control}
                  name="sportType"
                  render={({ field }) => (
                    <FormItem className="space-y-3">
                      <FormLabel>Select Sport</FormLabel>
                      <FormControl>
                        <RadioGroup
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          className="flex gap-4"
                        >
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Futsal" />
                            </FormControl>
                            <FormLabel className="font-normal">Futsal</FormLabel>
                          </FormItem>
                          <FormItem className="flex items-center space-x-3 space-y-0">
                            <FormControl>
                              <RadioGroupItem value="Cricksal" />
                            </FormControl>
                            <FormLabel className="font-normal">Cricksal</FormLabel>
                          </FormItem>
                        </RadioGroup>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="customerName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. John Doe" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="customerPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone Number</FormLabel>
                      <FormControl>
                        <Input type="tel" placeholder="e.g. 98xxxxxxxx" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {watchedPhone && form.getFieldState('customerPhone').isDirty && !form.getFieldState('customerPhone').invalid && (
                  <Card className="bg-secondary p-3 text-center border-dashed">
                      <CardContent className="p-0">
                      {isCheckingCount ? (
                          <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                          <Loader2 className="h-4 w-4 animate-spin" /> Checking loyalty status...
                          </p>
                      ) : (
                          <>
                          {bookingCount < 5 ? (
                              <p className="text-sm text-foreground">
                              You've made <span className="font-bold text-primary">{bookingCount}</span> Futsal booking(s).
                              Book <span className="font-bold text-primary">{5 - bookingCount}</span> more to get 1 free!
                              </p>
                          ) : (
                              <p className="text-sm font-bold text-primary flex items-center justify-center gap-2">
                                  <PartyPopper className="h-5 w-5 text-amber-500" /> Your next Futsal booking is FREE!
                              </p>
                          )}
                          </>
                      )}
                      </CardContent>
                  </Card>
                )}

                 <DialogFooter>
                  <Button type="submit" disabled={form.formState.isSubmitting} className='w-full text-lg h-12'>
                    {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Confirm Booking"}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </DialogFooter>
              </form>
            </Form>
          </DialogContent>
        </Dialog>

      </div>
    </section>
  );
}
