import { Suspense } from 'react';

import { Administration } from '@/components/admin/Administration';

export const metadata = {
  title: 'Administration',
  robots: { index: false, follow: false },
};

export default function PageAdministration() {
  return (
    <Suspense fallback={null}>
      <Administration />
    </Suspense>
  );
}
