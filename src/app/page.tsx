import { AppLayout } from '@/components/app/app-layout';
import { Dashboard } from '@/components/app/dashboard';
import { Suspense } from 'react';

export default function Home() {
  return (
    <AppLayout>
      <Suspense fallback={<div>Yükleniyor...</div>}>
        <Dashboard />
      </Suspense>
    </AppLayout>
  );
}
