'use client';

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/components/app/auth-provider';
import { Bell, PlusCircle, Check } from 'lucide-react';
import { useCollection, useFirebase, useMemoFirebase, addDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase';
import { collection, query, orderBy, limit, doc } from 'firebase/firestore';
import { useMemo } from 'react';
import { Badge } from '../ui/badge';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { tr } from 'date-fns/locale';

// Based on docs/backend.json
export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  sentAt: string; // ISO string
  notificationType: 'shift_reminder' | 'announcement';
  isRead: boolean;
}

export function NotificationMenu() {
  const { user } = useAuth();
  const { firestore } = useFirebase();

  const notificationsColRef = useMemoFirebase(() => {
    return user ? collection(firestore, 'users', user.uid, 'notifications') : null;
  }, [user, firestore]);
  
  const notificationsQuery = useMemoFirebase(() => {
      if (!notificationsColRef) return null;
      return query(notificationsColRef, orderBy('sentAt', 'desc'), limit(10));
  }, [notificationsColRef]);

  const { data: notifications } = useCollection<Notification>(notificationsQuery);

  const unreadCount = useMemo(() => {
    return notifications?.filter(n => !n.isRead).length || 0;
  }, [notifications]);

  const handleAddTestNotification = () => {
    if (!notificationsColRef || !user) return;
    const newNotif = {
        userId: user.uid,
        title: 'Vardiya Ataması',
        body: 'Yeni vardiyanız planlanmıştır. Lütfen kontrol ediniz.',
        sentAt: new Date().toISOString(),
        notificationType: 'announcement' as const,
        isRead: false,
    };
    addDocumentNonBlocking(notificationsColRef, newNotif);
  };

  const handleMarkAsRead = (notificationId: string) => {
    if (!notificationsColRef) return;
    const docRef = doc(notificationsColRef, notificationId);
    updateDocumentNonBlocking(docRef, { isRead: true });
  }

  if (!user) {
    return null;
  }

  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Bell />
                {unreadCount > 0 && (
                    <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 justify-center p-0">{unreadCount}</Badge>
                )}
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-80" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
                <div className="flex items-center justify-between">
                    <p className="text-sm font-medium leading-none">Bildirimler</p>
                    <Button variant="ghost" size="sm" onClick={handleAddTestNotification} className="h-auto px-2 py-1">
                        <PlusCircle className="mr-2 h-4 w-4"/> Test
                    </Button>
                </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                {notifications && notifications.length > 0 ? (
                    notifications.map(notif => (
                        <DropdownMenuItem key={notif.id} onSelect={(e) => { e.preventDefault(); if (!notif.isRead) { handleMarkAsRead(notif.id) } }} className={cn("flex-col items-start gap-1", !notif.isRead && "bg-accent/50")}>
                            <div className='flex justify-between w-full'>
                                <p className="text-sm font-medium">{notif.title}</p>
                                {!notif.isRead && <Check className="h-4 w-4 text-primary"/>}
                            </div>
                            <p className="text-xs text-muted-foreground">{notif.body}</p>
                            <p className="text-xs text-muted-foreground/70 self-end">
                                {formatDistanceToNow(new Date(notif.sentAt), { addSuffix: true, locale: tr })}
                            </p>
                        </DropdownMenuItem>
                    ))
                ) : (
                    <p className="p-4 text-center text-sm text-muted-foreground">Hiç bildiriminiz yok.</p>
                )}
            </DropdownMenuGroup>
        </DropdownMenuContent>
    </DropdownMenu>
  );
}
