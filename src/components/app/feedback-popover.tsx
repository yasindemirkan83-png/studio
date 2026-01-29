'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Cog } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function FeedbackPopover() {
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
        <Button variant="ghost" size="icon" aria-label="Ayarlar ve Geri Bildirim">
          <Cog className="text-primary" />
        </Button>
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
