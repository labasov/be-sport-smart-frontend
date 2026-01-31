// import { create } from "zustand";

// import { CoreService } from "../services/core-service/CoreService";
// import { Measure } from "../services/core-service/interfaces";

// type State = {
//   loading: boolean;
//   initialized: boolean;
//   measures: Measure[];
//   currentMeasureIndexes: number[];
//   firstStepIndexes: number[];
// };

// type Actions = {
//   loadMeasures: () => Promise<Measure[]>;
//   getCurrentMeasures: () => Measure[] | undefined;
//   getCurrentMeasureIndexes: () => number[];
//   getMeasureCount: () => number;
//   moveBack: () => Measure[];
//   moveNext: () => Measure[];
//   moveFirst: () => Measure[];
// };

// type MeasureStepperStore = State & Actions;

// const initialValues: State = {
//   loading: true,
//   initialized: false,
//   measures: [],
//   currentMeasureIndexes: [0, 1, 2],
//   firstStepIndexes: [0, 1, 2],
// };

// const formSteps = [
//   { 1: ["age", "gender", "height"] },
//   { 2: ["wing_span", "weight", "somatotype"] },
//   { 3: ["jawline", "resting_hr", "blood_type"] },
//   { 4: ["long_jump", "shuttle_run"] },
//   { 5: ["throw", "kick"] },
// ];

// const coreService = new CoreService();

// export const useMeasureStepperStore = create<MeasureStepperStore>()(
//   (set, get) => ({
//     ...initialValues,
//     loadMeasures: async (): Promise<Measure[]> => {
//       set({ loading: true });
//       const measures = await coreService.getMeasures();
//       set({ measures, loading: false, initialized: true });
//       return get().measures;
//     },
//     // getCurrentMeasures: () => {
//     //   const { measures, currentMeasureIndexes } = get();
//     //   return currentMeasureIndexes
//     //     .map((index) => measures[index])
//     //     .filter((measure) => measure !== undefined);
//     // },
//     // getCurrentMeasures: () => {
//     //   const { measures, currentMeasureIndexes } = get();
//     //   return [...new Set(currentMeasureIndexes)] // Убираем дубликаты
//     //     .map((index) => measures[index])
//     //     .filter((measure) => measure !== undefined);
//     // },
//     getCurrentMeasures: () => {
//       const { measures, currentMeasureIndexes } = get();
//       const filteredIndexes = [...new Set(currentMeasureIndexes)].filter(
//         (index) => index < measures.length
//       );

//       // Если остался один элемент, показываем только его
//       if (filteredIndexes.length < 3) {
//         return filteredIndexes.map((index) => measures[index]);
//       }

//       return filteredIndexes.map((index) => measures[index]);
//     },
//     // moveBack: () => {
//     //   const { currentMeasureIndexes, measures } = get();
//     //   const step = currentMeasureIndexes.length; // Размер шага = длина currentMeasureIndexes (обычно 3)
//     //   const newIndexes = currentMeasureIndexes.map((index) =>
//     //     Math.max(0, index - step)
//     //   );

//     //   set({ currentMeasureIndexes: newIndexes });
//     //   return newIndexes.map((index) => measures[index]);
//     // },
//     moveBack: () => {
//       const { currentMeasureIndexes, measures } = get();
//       const step = 3; // Шаг всегда 3, даже если был 1 элемент
//       const minIndex = 0;

//       // Берем самый маленький индекс из текущих
//       const firstIndex = Math.min(...currentMeasureIndexes);

//       // Генерируем предыдущую тройку
//       let newIndexes = Array.from(
//         { length: step },
//         (_, i) => firstIndex - step + i
//       );

//       // Фильтруем индексы, которые вышли за пределы
//       newIndexes = newIndexes.filter((index) => index >= minIndex);

//       // Если в начале массива меньше 3 элементов, возвращаем 0,1,2
//       if (newIndexes.length < step) {
//         newIndexes = Array.from({ length: step }, (_, i) => i).filter(
//           (index) => index < measures.length
//         );
//       }

//       set({ currentMeasureIndexes: newIndexes });
//       return newIndexes.map((index) => measures[index]);
//     },

//     // moveNext: () => {
//     //   const { currentMeasureIndexes, measures } = get();
//     //   const step = currentMeasureIndexes.length; // Размер шага = 3
//     //   const maxIndex = measures.length - 1;
//     //   const newIndexes = currentMeasureIndexes.map((index) =>
//     //     Math.min(maxIndex, index + step)
//     //   );

//     //   set({ currentMeasureIndexes: newIndexes });
//     //   return newIndexes.map((index) => measures[index]);
//     // },
//     // new //////////////////////////////////////////////////////////////////
//     // moveNext: () => {
//     //   const { currentMeasureIndexes, measures } = get();
//     //   const step = currentMeasureIndexes.length;
//     //   const maxIndex = measures.length - 1;

//     //   let newIndexes = currentMeasureIndexes.map((index) => index + step);

//     //   // Если достигли конца, останавливаемся на последнем доступном наборе
//     //   if (Math.max(...newIndexes) > maxIndex) {
//     //     newIndexes = Array.from(
//     //       { length: step },
//     //       (_, i) => maxIndex - (step - i - 1)
//     //     ).filter((index) => index >= 0);
//     //   }

//     //   // Убираем дубликаты
//     //   newIndexes = [...new Set(newIndexes)];

//     //   set({ currentMeasureIndexes: newIndexes });
//     //   return newIndexes.map((index) => measures[index]);
//     // },
//     /////////////////////////////////
//     moveNext: () => {
//       const { currentMeasureIndexes, measures } = get();
//       const step = currentMeasureIndexes.length;
//       const maxIndex = measures.length - 1;

//       let newIndexes = currentMeasureIndexes.map((index) => index + step);

//       // Убираем индексы, которые выходят за пределы массива
//       newIndexes = newIndexes.filter((index) => index <= maxIndex);

//       // Если осталось меньше 3 элементов, берем только последние доступные
//       if (newIndexes.length < step) {
//         newIndexes = Array.from(
//           { length: Math.min(step, measures.length - Math.min(...newIndexes)) },
//           (_, i) => Math.min(...newIndexes) + i
//         );
//       }

//       // Если остался только один индекс, возвращаем только его
//       if (newIndexes.length === 0) {
//         newIndexes = [maxIndex];
//       }

//       set({ currentMeasureIndexes: newIndexes });
//       return newIndexes.map((index) => measures[index]);
//     },

//     moveFirst: () => {
//       const { measures } = get();
//       const newIndexes = [0, 1, 2]; // Возвращаем к началу
//       set({ currentMeasureIndexes: newIndexes });
//       return newIndexes.map((index) => measures[index]);
//     },
//     getCurrentMeasureIndexes: () => get().currentMeasureIndexes,
//     getMeasureCount: () => get().measures.length,
//   })
// );
import { create } from "zustand";

import { CoreService } from "../services/core-service/CoreService";
import { Measure } from "../services/core-service/interfaces";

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
  ["shuttle_run", "kick", "throw"],
];
type State = {
  loading: boolean;
  initialized: boolean;
  measures: Measure[];
  currentMeasureIndexes: string[];
  firstStepIndexes: string[];
};

type Actions = {
  loadMeasures: () => Promise<Measure[]>;
  getCurrentMeasures: () => Measure[] | undefined;
  getCurrentMeasureIndexes: () => string[];
  getMeasureCount: () => number;
  moveBack: () => Measure[];
  moveNext: () => Measure[];
  moveFirst: () => Measure[];
  isFinalStep: () => boolean;
};

type MeasureStepperStore = State & Actions;

const initialValues: State = {
  loading: true,
  initialized: false,
  measures: [],
  currentMeasureIndexes: formSteps[0],
  firstStepIndexes: formSteps[0],
};

const coreService = new CoreService();

export const useMeasureStepperStore = create<MeasureStepperStore>()(
  (set, get) => ({
    ...initialValues,
    loadMeasures: async (): Promise<Measure[]> => {
      set({ loading: true });
      const measures = await coreService.getMeasures();
      set({ measures, loading: false, initialized: true });
      return get().measures;
    },
    getCurrentMeasures: () => {
      const { measures, currentMeasureIndexes } = get();
      const filteredMeasures = measures.filter((el) =>
        currentMeasureIndexes.includes(el.name)
      );
      return filteredMeasures;
    },
    moveBack: () => {
      const { currentMeasureIndexes, measures } = get();
      const currentStep = formSteps.indexOf(currentMeasureIndexes);
      const stepBack = formSteps[currentStep - 1];
      const prevMeasures = measures.filter((el) => stepBack.includes(el.name));
      set({ currentMeasureIndexes: stepBack });
      return prevMeasures;
    },
    moveNext: () => {
      const { currentMeasureIndexes, measures } = get();
      let stepForward;
      const currentStep = formSteps.indexOf(currentMeasureIndexes);
      if (currentStep === formSteps.length - 1) {
        stepForward = formSteps[formSteps.length - 1];
      } else {
        stepForward = formSteps[currentStep + 1];
      }

      const nextMeasures = measures.filter((el) =>
        stepForward.includes(el.name)
      );
      set({ currentMeasureIndexes: stepForward });
      return nextMeasures;
    },
    isFinalStep: () => {
      const { currentMeasureIndexes } = get();
      const currentStepIndex = formSteps.findIndex(
        (step) => JSON.stringify(step) === JSON.stringify(currentMeasureIndexes)
      );
      return currentStepIndex === formSteps.length - 1;
    },

    moveFirst: () => {
      const { measures } = get();
      const firstStep = formSteps[0];
      set({ currentMeasureIndexes: firstStep });
      const firstStepMeasures = measures.filter((el) =>
        firstStep.includes(el.name)
      );
      return firstStepMeasures;
    },
    getCurrentMeasureIndexes: () => get().currentMeasureIndexes,
    getMeasureCount: () => get().measures.length,
  })
);
