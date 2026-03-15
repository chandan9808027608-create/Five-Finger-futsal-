import { Dashboard } from "@/components/admin/Dashboard";
import { Suspense } from "react";

export default function AdminPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}
