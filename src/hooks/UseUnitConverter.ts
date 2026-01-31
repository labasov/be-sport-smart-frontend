import { useEffect, useState } from "react";
import { useUnitSwitcherStore } from "./UseUnitSwitcherStore";

interface USUnitState {
  feet: number | "";
  inches: number | "";
}

interface UseUSUnitConverterProps {
  measureName: string;
  value?: string;
  onChange?: (value: string) => void;
}

interface UseUSUnitConverterReturn {
  feet: number | "";
  inches: number | "";
  setFeet: (value: number | "") => void;
  setInches: (value: number | "") => void;
  shouldUseUSUnits: boolean;
}

/**
 * Хук для конвертации метрических значений (см) в американские единицы (футы/дюймы)
 * для параметров height, wing_span и long_jump
 */
export const useUSUnitConverter = ({
  measureName,
  value,
  onChange,
}: UseUSUnitConverterProps): UseUSUnitConverterReturn => {
  const unitSystem = useUnitSwitcherStore((state) => state.unitSystem);
  const [feet, setFeetState] = useState<number | "">("");
  const [inches, setInchesState] = useState<number | "">("");

  // Список параметров, которые должны использовать футы и дюймы
  const usUnitMeasures = ["height", "wing_span", "long_jump"];
  const shouldUseUSUnits =
    unitSystem === "us" && usUnitMeasures.includes(measureName);

  // Инициализация значений футов и дюймов при монтировании или изменении value
  useEffect(() => {
    if (shouldUseUSUnits && value) {
      const cm = parseFloat(value);
      if (!isNaN(cm)) {
        const totalInches = cm / 2.54;
        const feetValue = Math.floor(totalInches / 12);
        const inchesValue = Math.round(totalInches % 12);

        setFeetState(feetValue);
        setInchesState(inchesValue);
      }
    } else {
      // Сбрасываем состояние при переключении на метрическую систему
      setFeetState("");
      setInchesState("");
    }
  }, [shouldUseUSUnits, value, measureName]);

  // Обработчик изменения футов
  const setFeet = (newFeet: number | "") => {
    setFeetState(newFeet);

    if (onChange) {
      if (newFeet === "") {
        const cm = (inches || 0) * 2.54;
        onChange(cm.toFixed(2));
      } else {
        const cm = newFeet * 30.48 + (inches || 0) * 2.54;
        onChange(cm.toFixed(2));
      }
    }
  };

  // Обработчик изменения дюймов
  const setInches = (newInches: number | "") => {
    setInchesState(newInches);

    if (onChange) {
      if (newInches === "") {
        const cm = (feet || 0) * 30.48;
        onChange(cm.toFixed(2));
      } else {
        const cm = (feet || 0) * 30.48 + newInches * 2.54;
        onChange(cm.toFixed(2));
      }
    }
  };

  return {
    feet,
    inches,
    setFeet,
    setInches,
    shouldUseUSUnits,
  };
};
