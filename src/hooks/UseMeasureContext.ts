// import { createContext, useContext } from "react";

// import { Measure } from "../services/core-service/interfaces";

// export enum ScreenType {
//   Measuring = "Measuring",
//   Final = "Final",
// }

// type MeasureContextProps = {
//   loading: boolean;
//   screenType: ScreenType;
//   currentValue: string | undefined;
//   setCurrentValue: (value: string | undefined) => void;
//   currentMeasure: Measure | undefined;
//   actions: React.ReactNode;
// };

// export const MeasureContext = createContext<MeasureContextProps | undefined>(
//   undefined
// );

// export const useMeasureContext = () => {
//   const context = useContext(MeasureContext);
//   if (!context) {
//     throw new Error("useMeasureContext must be used within a MeasureProvider");
//   }
//   return context;
// };
import { createContext, useContext } from "react";

import { Measure } from "../services/core-service/interfaces";

export enum ScreenType {
  Measuring = "Measuring",
  Final = "Final",
}

type MeasureContextProps = {
  loading: boolean;
  screenType: ScreenType;
  currentValues: string[] | undefined;
  setCurrentValues: (values: string[] | undefined) => void;
  currentMeasures: Measure[] | undefined;
  actions: React.ReactNode;
};

export const MeasureContext = createContext<MeasureContextProps | undefined>(
  undefined
);

export const useMeasureContext = () => {
  const context = useContext(MeasureContext);
  if (!context) {
    throw new Error("useMeasureContext must be used within a MeasureProvider");
  }
  return context;
};
