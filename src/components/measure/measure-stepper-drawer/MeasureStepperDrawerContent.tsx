import { Box } from "@mui/material";
import React from "react";

import { useMeasureFlow } from "../../../hooks/MeasureFlow/UseMeasureFlow";
import {
  ScreenType,
  useMeasureContext,
} from "../../../hooks/UseMeasureContext";
import FinalScreen from "../FinalScreen";
import { MeasureForm } from "../measure-form/MeasureForm";
// import { MeasureImage } from "../MeasureImage";

export const MeasureStepperDrawerForm: React.FC = () => {
  const {
    currentValues,
    screenType,
    setCurrentValues,
    actions,
    currentMeasures,
  } = useMeasureContext();

  const isMeasuring = screenType == ScreenType.Measuring;
  const { isFinalScreen } = useMeasureFlow();
  return (
    <>
      {/* {isMeasuring && <MeasureImage />} */}
      <Box sx={{ padding: 2 }}>
        {isMeasuring && !isFinalScreen ? (
          <MeasureForm
            measures={currentMeasures}
            values={currentValues}
            onValuesChange={setCurrentValues}
          />
        ) : (
          <FinalScreen />
        )}
        <Box sx={{ paddingTop: isMeasuring && !isFinalScreen ? 2 : 6 }}>
          {actions}
        </Box>
      </Box>
    </>
  );
};
