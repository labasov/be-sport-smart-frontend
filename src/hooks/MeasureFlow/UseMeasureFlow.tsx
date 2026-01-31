import { useContext } from "react";

import {
  MeasureFlowContext,
  MeasureFlowContextProps,
} from "./MeasureFlowContext";

export const useMeasureFlow = (): MeasureFlowContextProps => {
  const context = useContext(MeasureFlowContext);
  if (!context) {
    throw new Error("useMeasureFlow must be used within a MeasureFlowProvider");
  }
  return context;
};
