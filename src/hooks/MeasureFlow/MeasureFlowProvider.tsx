import React, { useState } from "react";

import { MeasureFlowContext } from "./MeasureFlowContext";

export const MeasureFlowProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isFinalScreen, setIsFinalScreen] = useState(false);

  const showFinalScreen = () => setIsFinalScreen(true);
  const hideFinalScreen = () => setIsFinalScreen(false);

  return (
    <MeasureFlowContext.Provider
      value={{ isFinalScreen, showFinalScreen, hideFinalScreen }}
    >
      {children}
    </MeasureFlowContext.Provider>
  );
};
