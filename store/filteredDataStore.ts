import { InventoryMovement, Sales } from "@/interfaces";
import { create } from "zustand";

interface FilteredDataState {
  filteredSales: Sales[];
  filteredMovements: InventoryMovement[];
  setFilteredSales: (sales: Sales[]) => void;
  setFilteredMovements: (movements: InventoryMovement[]) => void;
}

export const useFilteredDataStore = create<FilteredDataState>((set) => ({
  filteredSales: [],
  filteredMovements: [],
  setFilteredSales: (filteredSales) => set({ filteredSales }),
  setFilteredMovements: (filteredMovements) => set({ filteredMovements }),
}));
