"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";

export function GalleryManager() {
  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
       <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">Manage Gallery</h1>
       </div>
        <Card>
            <CardHeader>
                <CardTitle>Upload & Organize Images</CardTitle>
                <CardDescription>
                    Functionality to add, remove, and reorder gallery images will be available here.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-center p-8">
                     <p className="text-muted-foreground">Gallery management UI will be built here.</p>
                </div>
            </CardContent>
        </Card>
    </main>
  );
}
