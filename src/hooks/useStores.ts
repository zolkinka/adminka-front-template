import { useContext } from 'react';
import { StoreContext } from '@/contexts/StoreContext';

export const useStores = () => {
  const stores = useContext(StoreContext);
  if (!stores) {
    throw new Error('useStores must be used within StoreProvider');
  }
  return stores;
};