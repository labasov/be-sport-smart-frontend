// import * as React from "react";

// import { ScreenType, useMeasureContext } from "../../hooks/UseMeasureContext";
// import { DashboardCard } from "../common/DashboardCard";

// import FinalScreen from "./FinalScreen";
// import { MeasureForm } from "./measure-form/MeasureForm";
// import { MeasureImage } from "./MeasureImage";

// export function MeasureStepperCard(): React.JSX.Element {
//   const {
//     loading,
//     screenType,
//     currentValue,
//     setCurrentValue,
//     actions,
//     currentMeasure,
//   } = useMeasureContext();

//   return (
//     <DashboardCard
//       titleKey={"measure.stepper.title"}
//       loading={loading}
//       buttomActions={actions}
//       media={screenType == ScreenType.Measuring && <MeasureImage />}
//     >
//       {(screenType == ScreenType.Measuring && (
//         <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
//           <MeasureForm
//             measure={currentMeasure}
//             value={currentValue}
//             onValueChange={setCurrentValue}
//           />
//         </div>
//       )) || <FinalScreen />}
//     </DashboardCard>
//   );
// }
import * as React from "react";

import { useMeasureFlow } from "../../hooks/MeasureFlow/UseMeasureFlow";
import { ScreenType, useMeasureContext } from "../../hooks/UseMeasureContext";
import { DashboardCard } from "../common/DashboardCard";

import FinalScreen from "./FinalScreen";
import { MeasureForm } from "./measure-form/MeasureForm";
import { MeasureImage } from "./MeasureImage";

export function MeasureStepperCard(): React.JSX.Element {
  const {
    loading,
    screenType,
    currentValues,
    setCurrentValues,
    actions,
    currentMeasures,
  } = useMeasureContext();
  const { isFinalScreen } = useMeasureFlow();

  // const formSteps = [
  //   ["age", "gender", "height"],
  //   ["wing_span", "weight", "somatotype"],
  //   ["jawline", "resting_hr", "blood_type"],
  //   ["long_jump", "shuttle_run"],
  //   ["throw", "kick"],
  // ];
  const formSteps = [
    ["age", "gender"],
    ["height", "wing_span"],
    ["weight", "somatotype"],
    ["jawline", "blood_type"],
    ["resting_hr", "long_jump"],
    [
      "Motor Skills and Agility Test",
      "Coordination Test 1",
      "Coordination Test 2",
    ],
  ];

  const measureNames = new Set(currentMeasures?.map((m) => m.name) ?? []);

  const rawIndex = formSteps.findIndex((step) =>
    step.some((field) => measureNames.has(field))
  );

  const currentStep = rawIndex === -1 ? formSteps.length : rawIndex + 1;
  const steps = formSteps.length;

  const stepInfo =
    // !isFinalScreen &&
    currentStep > 0 ? `Step ${currentStep}/${steps}` : null;

  const handleValueChange = (values: string[] | undefined) => {
    setCurrentValues(values || []);
  };

  return (
    <DashboardCard
      titleKey={"measure.stepper.title"}
      loading={loading}
      buttomActions={actions}
      media={
        screenType === ScreenType.Measuring &&
        !isFinalScreen &&
        currentStep < steps && <MeasureImage />
      }
      stepInfo={stepInfo}
    >
      {isFinalScreen || screenType !== ScreenType.Measuring ? (
        <FinalScreen />
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <MeasureForm
            measures={currentMeasures}
            values={currentValues}
            onValuesChange={handleValueChange}
          />
        </div>
      )}
    </DashboardCard>
  );
}
