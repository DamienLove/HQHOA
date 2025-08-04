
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
    <path d="M2 13.5V6.5C2 5.39543 2.89543 4.5 4 4.5H12" />
    <path d="M20 4.5H12" />
    <path d="M20 4.5V17.5C20 18.6046 19.1046 19.5 18 19.5H12" />
    <path d="M12 4.5V19.5" />
    <path d="M12 19.5H4C2.89543 19.5 2 18.6046 2 17.5V13.5" />
    <path d="M8 12H16" />
    <path d="M8 9H16" />
  </svg>
);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: "/hoa", label: "HOA Profile", icon: Building },
    { href: "/household", label: "My Household", icon: Users },
    { href: "/community-board", label: "Community Board", icon: LayoutDashboard },
    { href: "/projects", label: "Projects", icon: ClipboardCheck },
    { href: "/documents", label: "Documents", icon: FileText },
    { href: "/voting", label: "Voting", icon: Vote },
    { href: "/finances", label: "Finances", icon: Wallet },
    { href: "/messages", label: "Messages", icon: MessageCircle },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
            <Link href="/hoa" className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/20 text-primary">
                <Logo />
              </div>
              <h1 className="text-xl font-bold font-headline tracking-tighter">Head HOA</h1>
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
            <h1 className="text-lg font-bold font-headline tracking-tighter">Head HOA</h1>
          </Link>
        </div>
        <div className="h-[calc(100vh-53px)] md:h-screen overflow-hidden">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
