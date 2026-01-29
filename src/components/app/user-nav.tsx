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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuth } from '@/components/app/auth-provider';
import { auth } from '@/lib/firebase/client';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Popover, PopoverTrigger, PopoverContent } from '@/components/ui/popover';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { LogOut, MessageSquare } from 'lucide-react';

function FeedbackDialog() {
    const [feedback, setFeedback] = useState('');
    const { toast } = useToast();

    const handleSendFeedback = () => {
        if (!feedback.trim()) {
            toast({
                title: 'Hata',
                description: 'Lütfen bir mesaj girin.',
                variant: 'destructive',
            });
            return;
        }
        window.location.href = `mailto:yasindemirkan83@gmail.com?subject=ANFA Vardiya Takip Geri Bildirim&body=${encodeURIComponent(
        feedback
        )}`;
        toast({
            title: 'Başarılı',
            description: 'Geri bildiriminiz için e-posta istemciniz açılıyor.',
        });
    };
    
    return (
        <Popover>
            <PopoverTrigger asChild>
                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                    <MessageSquare className="mr-2 h-4 w-4" />
                    <span>Geri Bildirim</span>
                </DropdownMenuItem>
            </PopoverTrigger>
            <PopoverContent className="w-80">
                <div className="grid gap-4">
                <div className="space-y-2">
                    <h4 className="font-medium leading-none">📩 Geri Bildirim</h4>
                    <p className="text-sm text-muted-foreground">
                    Görüş ve önerilerinizi bizimle paylaşın.
                    </p>
                </div>
                <div className="grid gap-2">
                    <Label htmlFor="feedbackText" className="sr-only">Geri bildiriminiz</Label>
                    <Textarea
                    id="feedbackText"
                    placeholder="Görüş ve önerileriniz..."
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    />
                    <Button onClick={handleSendFeedback}>Gönder</Button>
                </div>
                <p className="text-xs text-muted-foreground">
                    Mail: yasindemirkan83@gmail.com
                </p>
                </div>
            </PopoverContent>
        </Popover>
    );
}


export function UserNav() {
  const { user } = useAuth();
  const router = useRouter();

  const handleSignOut = async () => {
    await signOut(auth);
    router.push('/login');
  };

  if (!user) {
    return null;
  }

  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-8 w-8 rounded-full">
            <Avatar className="h-9 w-9">
                <AvatarImage
                src={user.photoURL || ''}
                alt={user.displayName || 'User'}
                />
                <AvatarFallback>{user.displayName?.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">
                {user.displayName}
                </p>
                <p className="text-xs leading-none text-muted-foreground">
                {user.email}
                </p>
            </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
                <FeedbackDialog />
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Çıkış Yap</span>
            </DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  );
}
