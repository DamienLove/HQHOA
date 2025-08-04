
"use client";

import * as React from "react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarTrigger,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarInset,
} from "@/components/ui/sidebar";
import {
  Users,
  MessageCircle,
  FileText,
  Wallet,
  LayoutDashboard,
  LogOut,
  Building,
  ClipboardCheck,
  Vote
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { usePathname } from "next/navigation";
import Link from 'next/link';

const Logo = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: "/hoa", label: "HOA Profile", icon: Building },
    { href: "/projects", label: "Projects", icon: ClipboardCheck },
    { href: "/finances", label: "Finances", icon: Wallet },
    { href: "/documents", label: "Documents", icon: FileText },
    { href: "/community-board", label: "Community Board", icon: LayoutDashboard },
    { href: "/voting", label: "Voting", icon: Vote },
    { href: "/messages", label: "Messages", icon: MessageCircle },
    { href: "/household", label: "My Household", icon: Users },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
            <Link href="/hoa" className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Logo />
              </div>
              <h1 className="text-xl font-bold font-headline tracking-tighter">Better HOA</h1>
            </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  icon={item.icon}
                  tooltip={{children: item.label}}
                >
                  <Link href={item.href}>
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-4 flex flex-col gap-4">
          <div className="flex items-center gap-3 p-2 rounded-lg bg-muted">
            <Avatar>
              <AvatarImage src="https://i.pravatar.cc/150?u=a042581f4e29026704d" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="font-semibold text-sm">Jane Doe</span>
              <span className="text-xs text-muted-foreground">jane.doe@email.com</span>
            </div>
          </div>
           <SidebarMenu>
             <SidebarMenuItem>
                <Link href="/">
                  <SidebarMenuButton icon={LogOut}>
                    <span>Logout</span>
                  </SidebarMenuButton>
                </Link>
             </SidebarMenuItem>
           </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <div className="flex items-center gap-4 md:hidden p-2 border-b">
          <SidebarTrigger/>
          <Link href="/hoa" className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-primary/20 text-primary">
              <Logo />
            </div>
            <h1 className="text-lg font-bold font-headline tracking-tighter">Better HOA</h1>
          </Link>
        </div>
        <div className="h-[calc(100vh-53px)] md:h-screen overflow-hidden">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
