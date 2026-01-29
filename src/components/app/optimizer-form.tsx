'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { optimizeShiftSchedule, OptimizeShiftScheduleOutput } from '@/ai/flows/optimize-shift-schedule';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  numTeamMembers: z.coerce.number().min(1, 'En az 1 ekip üyesi olmalıdır.'),
  desiredCoverage: z.string().min(10, 'Lütfen daha ayrıntılı bir karşılama hedefi belirtin.'),
  constraints: z.string().min(10, 'Lütfen daha ayrıntılı kısıtlamalar belirtin.'),
});

export function OptimizerForm() {
  const [result, setResult] = useState<OptimizeShiftScheduleOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      numTeamMembers: 4,
      desiredCoverage: 'Günde 24 saat, her zaman en az 1 kişi görevde olacak şekilde kapsama.',
      constraints: 'Fazla mesaiyi en aza indir. Haftalık izinleri adil dağıt.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const res = await optimizeShiftSchedule(values);
      setResult(res);
    } catch (error) {
      console.error('Optimizasyon hatası:', error);
      // Here you could use a toast to show an error message
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Optimizasyon Parametreleri</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="numTeamMembers"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Ekip Üye Sayısı</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="desiredCoverage"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>İstenen Kapsama</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="constraints"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Kısıtlamalar</FormLabel>
                    <FormControl>
                      <Textarea {...field} rows={3} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Optimize Ediliyor...' : 'Vardiya Planı Oluştur'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="text-center p-8">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Yapay zeka en iyi planı hazırlıyor...</p>
        </div>
      )}

      {result && (
        <div className="space-y-4 mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Önerilen Vardiya Planı</CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="whitespace-pre-wrap font-sans text-sm">{result.schedule}</pre>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-primary">Gerekçe</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{result.justification}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
