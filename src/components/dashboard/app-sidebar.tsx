
"use client";

import * as React from "react";
import { 
  BookOpen, 
  LayoutDashboard, 
  MessageSquare, 
  FileText, 
  Settings, 
  Sparkles, 
  Users,
  LogOut,
  GraduationCap
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MOCK_USER } from "@/lib/mock-data";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function AppSidebar() {
  const pathname = usePathname();

  const navItems = [
    { title: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
    { title: "My Courses", icon: BookOpen, href: "/dashboard/courses" },
    { title: "Assignments", icon: FileText, href: "/dashboard/assignments" },
    { title: "Discussion Forum", icon: MessageSquare, href: "/dashboard/forum" },
    { title: "AI Assistant", icon: Sparkles, href: "/dashboard/ai" },
  ];

  if (MOCK_USER.role === 'ADMIN') {
    navItems.push({ title: "User Management", icon: Users, href: "/dashboard/admin" });
  }

  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="p-6">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-xl font-headline font-bold text-sidebar-foreground">GoLearn</span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton 
                asChild 
                isActive={pathname === item.href}
                tooltip={item.title}
                className="hover:bg-sidebar-accent transition-colors"
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
                  <span className="text-sm font-medium">{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4 mt-auto">
        <SidebarSeparator className="mb-4 opacity-20" />
        <div className="flex items-center gap-3 px-2 mb-4">
          <Avatar className="h-9 w-9 border-2 border-accent/20">
            <AvatarImage src={MOCK_USER.avatar} />
            <AvatarFallback>{MOCK_USER.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold text-sidebar-foreground truncate">{MOCK_USER.name}</span>
            <span className="text-xs text-sidebar-foreground/70 truncate">{MOCK_USER.role}</span>
          </div>
        </div>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="hover:bg-sidebar-accent">
              <Link href="/dashboard/settings">
                <Settings className="h-5 w-5" />
                <span>Settings</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton className="text-destructive hover:bg-destructive/10 hover:text-destructive">
              <LogOut className="h-5 w-5" />
              <span>Sign Out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
