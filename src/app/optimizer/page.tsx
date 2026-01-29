import { AppLayout } from '@/components/app/app-layout';
import { OptimizerForm } from '@/components/app/optimizer-form';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bot } from 'lucide-react';

export default function OptimizerPage() {
  return (
    <AppLayout>
      <Card className="mb-4 bg-gradient-to-br from-card to-secondary">
          <CardHeader>
            <div className="flex items-center gap-4">
                <Bot className="text-primary size-8"/>
                <div>
                    <CardTitle className="text-primary text-xl">AI Vardiya Optimize Edici</CardTitle>
                    <CardDescription>Parametreleri girin ve yapay zekanın en uygun vardiya planını oluşturmasını izleyin.</CardDescription>
                </div>
            </div>
          </CardHeader>
      </Card>
      <OptimizerForm />
    </AppLayout>
  );
}
