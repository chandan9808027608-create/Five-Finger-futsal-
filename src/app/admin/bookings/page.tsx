import { BookingsManager } from "@/components/admin/BookingsManager";
import { Suspense } from "react";

export default function AdminBookingsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BookingsManager />
    </Suspense>
  );
}
