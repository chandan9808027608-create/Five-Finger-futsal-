import { SlotManager } from "@/components/admin/SlotManager";
import { Suspense } from "react";

export default function AdminSlotBlockerPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SlotManager />
        </Suspense>
    );
}
