import { enqueueSnackbar } from "notistack";
import * as React from "react";
import { useEffect } from "react";

import { useMeasureFlow } from "../../hooks/MeasureFlow/UseMeasureFlow";
import { MeasureContext, ScreenType } from "../../hooks/UseMeasureContext";
import { useStaticTranslation } from "../../hooks/UseTranslation";
import { Measure, MeasureType } from "../../services/core-service/interfaces";
import { useMeasureStepperStore } from "../../stores/MeasureStepperStore";
import { useMeasureValuesStore } from "../../stores/MeasureValuesStore";

import { MeasureStepperActions } from "./MeasureStepperActions";
export interface MeasureStepperProviderProps {
  measuresUpdated: (useNoValues?: boolean) => Promise<void>;
  children: React.ReactNode;
}

export function MeasureStepperProvider({
  children,
  measuresUpdated,
}: MeasureStepperProviderProps): React.JSX.Element {
  const { t } = useStaticTranslation();
  const {
    loading,
    initialized,
    currentMeasureIndexes,
    firstStepIndexes,
    loadMeasures,
    getCurrentMeasures,
    moveBack,
    moveNext,
    moveFirst,
    isFinalStep,
  } = useMeasureStepperStore();
  const currentMeasures = getCurrentMeasures();
  const { getMeasureValues, setMeasureValues, clearAllMeasureValues } =
    useMeasureValuesStore();
  const [submittedLastMeasure, setSubmittedLastMeasure] = React.useState(false);
  const { isFinalScreen, showFinalScreen, hideFinalScreen } = useMeasureFlow();
  useEffect(() => {
    if (!initialized) {
      loadMeasures();
    }
  }, []);

  const handleClickBack = () => {
    setSubmittedLastMeasure(false);
    hideFinalScreen();
    if (!submittedLastMeasure) {
      moveBack();
    }
  };

  const handleClickSubmit = async () => {
    if (!currentMeasures || currentMeasures.length === 0) {
      return;
    }

    const measureValues = getMeasureValues(currentMeasures);
    let newMeasureAccepted = false;

    const hasEmpty = !isFinalStep() && measureValues.some((val) => val === "");

    if (hasEmpty) {
      enqueueSnackbar(t("sport.rank.alerts.emptyFormField"), {
        variant: "error",
      });
      return;
    }

    for (let i = 0; i < currentMeasures.length; i++) {
      const currentMeasure = currentMeasures[i];
      const measureValue = measureValues[i];

      switch (currentMeasure.type) {
        case MeasureType.String:
        case MeasureType.Number:
          if (measureValue) {
            if (
              !!currentMeasure.minValue &&
              Number(measureValue) < currentMeasure.minValue
            ) {
              enqueueSnackbar(
                t("sport.rank.alerts.measureBelowMin", {
                  min: currentMeasure.minValue,
                }),
                { variant: "error" }
              );
              return;
            }

            if (
              !!currentMeasure.maxValue &&
              Number(measureValue) > currentMeasure.maxValue
            ) {
              enqueueSnackbar(
                t("sport.rank.alerts.measureAboveMax", {
                  max: currentMeasure.maxValue,
                }),
                { variant: "error" }
              );
              return;
            }

            newMeasureAccepted = true;
          } else if (currentMeasure.options.length > 0) {
            setMeasureValues(
              currentMeasures,
              currentMeasures.map((m) => m.options[0])
            );
            newMeasureAccepted = true;
          }
          break;
        case MeasureType.Boolean:
          if (measureValue) {
            newMeasureAccepted = true;
          } else {
            setMeasureValues(
              currentMeasures,
              currentMeasures.map(() => "false")
            );
            newMeasureAccepted = true;
          }
          break;
        default:
          break;
      }
    }

    if (!newMeasureAccepted) {
      enqueueSnackbar(t("sport.rank.alerts.nonValidMeasure"), {
        variant: "error",
      });
    } else {
      await measuresUpdated();
      // if (JSON.stringify(moveNext()) === JSON.stringify(currentMeasures)) {
      //   setSubmittedLastMeasure(true);
      // }
      if (isFinalStep()) {
        setSubmittedLastMeasure(true);
        showFinalScreen();
      } else {
        moveNext();
      }
    }
  };

  const handleClickReset = async () => {
    clearAllMeasureValues();
    await measuresUpdated(true);
    moveFirst();
    setSubmittedLastMeasure(false);
    hideFinalScreen();
  };

  // const formSteps = [
  //   ["age", "gender", "height"],
  //   ["wing_span", "weight", "somatotype"],
  //   ["jawline", "resting_hr", "blood_type"],
  //   ["long_jump", "shuttle_run"],
  //   ["throw", "kick"],
  // ];

  const handleSetCurrentValue = (values?: string[]) => {
    if (!currentMeasures || currentMeasures.length === 0) {
      return;
    }

    setSubmittedLastMeasure(false);
    setMeasureValues(currentMeasures, values || []);
  };

  const actions = (
    <MeasureStepperActions
      onClickBack={handleClickBack}
      onClickSubmit={handleClickSubmit}
      onClickReset={handleClickReset}
      firstStep={
        JSON.stringify(currentMeasureIndexes) ===
        JSON.stringify(firstStepIndexes)
      }
      lastStep={isFinalStep()}
      showReset={isFinalScreen}
      showSubmit={true}
    />
  );

  const screenType = submittedLastMeasure
    ? ScreenType.Final
    : ScreenType.Measuring;

  return (
    <MeasureContext.Provider
      value={{
        loading,
        screenType,
        actions,
        currentValues: getMeasureValues(currentMeasures as Measure[]),
        setCurrentValues: handleSetCurrentValue,
        currentMeasures,
      }}
    >
      {children}
    </MeasureContext.Provider>
  );
}
