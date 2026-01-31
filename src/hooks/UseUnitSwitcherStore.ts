import { create } from "zustand";

interface UnitSystemState {
  unitSystem: "metric" | "us";
  setUnitSystem: (unit: "metric" | "us") => void;
}

export const useUnitSwitcherStore = create<UnitSystemState>((set) => ({
  unitSystem: (localStorage.getItem("unitSystem") as "metric" | "us") || "us",
  setUnitSystem: (unit) => {
    localStorage.setItem("unitSystem", unit);
    set({ unitSystem: unit });
  },
}));
