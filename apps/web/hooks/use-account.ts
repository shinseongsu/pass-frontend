'use client';

import { useEffect } from 'react';
import { useSetAtom } from 'jotai';
import { useAccountLoader } from '@pass/state';
import { hydrateEnvironmentAtom } from '@/state/ui-atoms';

// Web restores the saved environment first, then loads through the same-origin /api proxy.
export function useAccount() {
  const hydrate = useSetAtom(hydrateEnvironmentAtom);

  useEffect(() => {
    hydrate();
  }, [hydrate]);
  useAccountLoader('');
}
