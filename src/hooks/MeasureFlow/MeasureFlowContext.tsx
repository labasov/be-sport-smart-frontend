import { createContext } from "react";

export interface MeasureFlowContextProps {
  isFinalScreen: boolean;
  showFinalScreen: () => void;
  hideFinalScreen: () => void;
}

export const MeasureFlowContext = createContext<
  MeasureFlowContextProps | undefined
>(undefined);
