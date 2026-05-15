import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface StoreState {
  isAgeVerified: boolean;
  verifyAge: (verified: boolean) => void;
  isOpen: () => boolean;
}

export const useStoreSettings = create<StoreState>()(
  persist(
    (set) => ({
      isAgeVerified: false,
      verifyAge: (verified) => set({ isAgeVerified: verified }),
      isOpen: () => {
        const hour = new Date().getHours();
        // Business Rule: Open from 10:00 AM to 02:00 AM
        return hour >= 10 || hour < 2;
      }
    }),
    { name: 'store-settings' }
  )
);
