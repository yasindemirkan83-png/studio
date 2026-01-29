'use client';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bot, Home, Shield } from 'lucide-react';
import { UserNav } from './user-nav';
import { NotificationMenu } from './notification-menu';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <div className="bg-background text-foreground min-h-screen">
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 font-headline">
              <Shield className="text-primary size-8" />
              <h1 className="text-xl font-extrabold text-primary">ANFA GÜVENLİK</h1>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/'}>
                  <Link href="/">
                    <Home />
                    <span className="truncate">Vardiya Takip</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === '/optimizer'}>
                  <Link href="/optimizer">
                    <Bot />
                    <span className="truncate">Vardiya Optimize</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <header className="flex items-center justify-between p-4 border-b h-16 md:justify-end">
                <SidebarTrigger className="md:hidden" />
                <div className="flex items-center gap-4">
                  <NotificationMenu />
                  <UserNav />
                </div>
            </header>
            <main className="p-2 md:p-4">
                <div className="max-w-xl mx-auto">
                    {children}
                </div>
            </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
