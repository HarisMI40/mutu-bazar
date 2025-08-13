'use client';

import { ProgressProvider } from '@bprogress/next/app';

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
        <ProgressProvider
          height="4px"
          color="#06A4D3"
          options={{ showSpinner: false }}
          shallowRouting
        >
          {children}
        </ProgressProvider>
  );
};

export default Providers;