"use client";

import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  CalendarX,
  LogOut,
} from "lucide-react";
import { Logo } from "@/components/shared/Logo";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { useUser } from "@/firebase/auth/use-user";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { getAuth, signOut } from "firebase/auth";

export function AdminLayout({ children }: { children: React.Node }) {
  const pathname = usePathname();
  const { user } = useUser();
  
  const handleLogout = async () => {
    const auth = getAuth();
    await signOut(auth);
    // The useUser hook in the layout will handle the redirect.
  };

  const isActive = (route: string) => pathname === route;

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive("/admin")} tooltip="Dashboard">
                    <Link href="/admin">
                        <LayoutDashboard />
                        <span>Dashboard</span>
                    </Link>
                </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive("/admin/bookings")} tooltip="All Bookings">
                    <Link href="/admin/bookings">
                        <CalendarCheck />
                        <span>Bookings</span>
                    </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={isActive("/admin/block-slots")} tooltip="Block Slots">
                    <Link href="/admin/block-slots">
                        <CalendarX />
                        <span>Block Slots</span>
                    </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2">
            <div className="flex items-center gap-3 rounded-md p-2 bg-muted/50">
                <Avatar className="h-9 w-9">
                    <AvatarFallback>{user?.email?.[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col text-sm overflow-hidden">
                    <span className="font-medium text-foreground truncate">{user?.displayName || 'Admin'}</span>
                    <span className="text-xs text-muted-foreground truncate">{user?.email}</span>
                </div>
                <Button variant="ghost" size="icon" className="ml-auto shrink-0" onClick={handleLogout} aria-label="Log out">
                    <LogOut className="h-5 w-5"/>
                </Button>
            </div>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6 sticky top-0 z-30">
          <SidebarTrigger className="md:hidden" />
          <div className="w-full flex-1">
            {/* Page title could be managed here via context or breadcrumbs */}
          </div>
        </header>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
