"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { getGalleryImages, addGalleryImage, removeGalleryImage } from "@/app/actions";
import { Loader2, Trash2, PlusCircle, AlertCircle } from "lucide-react";
import type { ImagePlaceholder } from "@/lib/placeholder-images";
import { Alert, AlertDescription } from "@/components/ui/alert";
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
import { Skeleton } from "../ui/skeleton";


export function GalleryManager() {
  const [images, setImages] = useState<ImagePlaceholder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [isDeleting, setIsDeleting] = useState<string | null>(null);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageDesc, setNewImageDesc] = useState("");
  const [newImageHint, setNewImageHint] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    setIsLoading(true);
    try {
      const fetchedImages = await getGalleryImages();
      setImages(fetchedImages);
    } catch (error) {
      toast({ variant: "destructive", title: "Failed to load images." });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageUrl || !newImageDesc) {
      toast({ variant: "destructive", title: "Please fill all fields." });
      return;
    }
    setIsAdding(true);
    try {
      const result = await addGalleryImage({ imageUrl: newImageUrl, description: newImageDesc, imageHint: newImageHint });
      if (result.success) {
        toast({ title: "Image Added", description: "The new image has been added to your gallery." });
        setImages(prev => [result.image, ...prev]);
        setNewImageUrl("");
        setNewImageDesc("");
        setNewImageHint("");
      } else {
        toast({ variant: "destructive", title: "Failed to add image." });
      }
    } catch (error) {
       toast({ variant: "destructive", title: "An error occurred." });
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeleteImage = async (id: string) => {
    setIsDeleting(id);
    try {
      const result = await removeGalleryImage(id);
      if (result.success) {
        toast({ title: "Image Removed", description: "The image has been removed from your gallery." });
        setImages(prev => prev.filter(img => img.id !== id));
      } else {
        toast({ variant: "destructive", title: "Failed to remove image." });
      }
    } catch (error) {
       toast({ variant: "destructive", title: "An error occurred." });
    } finally {
        setIsDeleting(null);
    }
  };

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
      <div className="flex items-center">
        <h1 className="text-lg font-semibold md:text-2xl">Manage Gallery</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add New Image</CardTitle>
          <CardDescription>Add a new image to your public gallery by providing a URL.</CardDescription>
        </CardHeader>
        <CardContent>
           <Alert className="mb-6">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  These changes are for demonstration only and will reset when the server restarts. A database is needed for permanent storage.
                </AlertDescription>
            </Alert>
          <form onSubmit={handleAddImage} className="grid md:grid-cols-2 gap-6 items-end">
            <div className="space-y-4">
                 <div className="space-y-2">
                    <Label htmlFor="imageUrl">Image URL</Label>
                    <Input id="imageUrl" placeholder="https://images.unsplash.com/..." value={newImageUrl} onChange={e => setNewImageUrl(e.target.value)} required />
                </div>
                 <div className="grid sm:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="imageDesc">Description</Label>
                        <Input id="imageDesc" placeholder="e.g. Players in action" value={newImageDesc} onChange={e => setNewImageDesc(e.target.value)} required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="imageHint">AI Hint (1-2 words)</Label>
                        <Input id="imageHint" placeholder="e.g. futsal game" value={newImageHint} onChange={e => setNewImageHint(e.target.value)} />
                    </div>
                </div>
            </div>
            <Button type="submit" disabled={isAdding} className="w-full md:w-auto self-end h-10">
              {isAdding ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <PlusCircle className="mr-2 h-4 w-4" />}
              Add Image
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Current Gallery</CardTitle>
          <CardDescription>Images currently displayed on your homepage.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => <Skeleton key={i} className="aspect-video w-full" />)}
            </div>
          ) : images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {images.map(image => (
                <Card key={image.id} className="group relative overflow-hidden">
                  <Image src={image.imageUrl} alt={image.description} width={400} height={300} className="aspect-video object-cover w-full h-full" />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="icon" disabled={isDeleting === image.id}>
                          {isDeleting === image.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently remove the image from your gallery.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDeleteImage(image.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                  <p className="absolute bottom-0 left-0 right-0 p-2 text-xs bg-black/50 text-white truncate">{image.description}</p>
                </Card>
              ))}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">Your gallery is empty.</p>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
