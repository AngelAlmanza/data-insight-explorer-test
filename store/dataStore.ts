import { InventoryMovement, Sales } from "@/interfaces";
import { create } from "zustand";

interface DataState {
  sales: Sales[];
  movements: InventoryMovement[];
  isDataInitialized: boolean;
  setSales: (sales: Sales[]) => void;
  setMovements: (movements: InventoryMovement[]) => void;
  setIsDataInitialized: (isDataInitialized: boolean) => void;
}

export const useDataStore = create<DataState>((set) => ({
  sales: [],
  movements: [],
  isDataInitialized: false,
  setSales: (sales) => set({ sales }),
  setMovements: (movements) => set({ movements }),
  setIsDataInitialized: (isDataInitialized) => set({ isDataInitialized }),
}))