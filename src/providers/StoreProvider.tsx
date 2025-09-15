import { type ReactNode } from 'react';
import { StoreContext } from '@/contexts/StoreContext';
import { rootStore } from '@/stores/RootStore';

interface StoreProviderProps {
  children: ReactNode;
}

export const StoreProvider = ({ children }: StoreProviderProps) => {
  return (
    <StoreContext.Provider value={rootStore}>
      {children}
    </StoreContext.Provider>
  );
};