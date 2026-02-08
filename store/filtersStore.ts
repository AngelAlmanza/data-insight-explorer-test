import { TimePeriod } from "@/types";
import { create } from "zustand";

interface FilterState {
  selectedCategory: string;
  setSelectedCategory: (value: string) => void;
  selectedZone: string;
  setSelectedZone: (value: string) => void;
  timePeriod: TimePeriod;
  setSelectedTimePeriod: (value: TimePeriod) => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  selectedCategory: "all",
  setSelectedCategory: (value) => set({ selectedCategory: value }),
  selectedZone: "all",
  setSelectedZone: (value) => set({ selectedZone: value }),
  timePeriod: "30d",
  setSelectedTimePeriod: (value) => set({ timePeriod: value }),
}));
