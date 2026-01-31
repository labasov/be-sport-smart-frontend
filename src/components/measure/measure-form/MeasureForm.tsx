// import { Grid, Typography, FormControl, Box, Tooltip } from "@mui/material";
// import { useImperativeHandle, forwardRef, useRef } from "react";

// import {
//   // useDynamicTranslation,
//   useStaticTranslation,
// } from "../../../hooks/UseTranslation";
// import {
//   Measure,
//   MeasureType,
// } from "../../../services/core-service/interfaces";
// import HowToMeasure from "../how-to-measure/HowToMeasure";

// import { MeasureChoice } from "./MeasureChoice";
// import { MeasureInput } from "./MeasureInput";
// import { MeasureSkeletonForm } from "./MeasureSkeletonForm";

// export interface MeasureFormProps {
//   measure: Measure | undefined;
//   value?: string;
//   onValueChange: (value: string | undefined) => void;
// }

// export interface MeasureFormHandle {
//   submitForm: () => void;
// }

// export const MeasureForm = forwardRef<MeasureFormHandle, MeasureFormProps>(
//   ({ measure, value, onValueChange }, ref) => {
//     // const { t } = useDynamicTranslation();
//     const { t: tStatic } = useStaticTranslation();
//     const formRef = useRef<HTMLFormElement>(null);

//     useImperativeHandle(ref, () => ({
//       submitForm: () => {
//         if (formRef.current) {
//           formRef.current.dispatchEvent(
//             new Event("submit", { cancelable: true, bubbles: true })
//           );
//         }
//       },
//     }));

//     if (measure === undefined) {
//       return <MeasureSkeletonForm />;
//     }
//     // console.log(measure);
//     // const measureName = t(`measures.${measure.name}.name`);
//     // const measureDescription = t(`measures.${measure.name}.description`);
//     const measureName =
//       measure.name.charAt(0).toUpperCase() + measure.name.slice(1);
//     const measureDescription =
//       "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut, incidunt!";

//     return (
//       <form
//         ref={formRef}
//         onSubmit={(event) => {
//           event.preventDefault();
//         }}
//       >
//         <Box sx={{ flexGrow: 1 }}>
//           <Grid container spacing={3}>
//             <Grid item md={12} xs={12}>
//               <Tooltip title={measureDescription}>
//                 <Typography gutterBottom variant="h5" component="div">
//                   {measureName}
//                 </Typography>
//               </Tooltip>
//               {/* <Typography variant="body2" color="text.secondary">
//                 {measureDescription}
//               </Typography> */}
//             </Grid>
//           </Grid>
//         </Box>
//         <Grid container sx={{ mt: 1 }}>
//           <Grid item md={8} xs={12}>
//             <FormControl fullWidth required>
//               {measure.type === MeasureType.Boolean ? (
//                 <MeasureChoice
//                   name={measure.name}
//                   size="small"
//                   value={value}
//                   onChange={(value) => onValueChange(value.toString())}
//                 />
//               ) : measure.type === MeasureType.Number ||
//                 measure.type === MeasureType.String ? (
//                 <MeasureInput
//                   name={measure.name}
//                   options={measure.options}
//                   type={measure.type}
//                   size="small"
//                   value={value}
//                   onChange={onValueChange}
//                 />
//               ) : (
//                 <>{tStatic("measures.form.unsuported")}</>
//               )}
//             </FormControl>
//           </Grid>
//           <Grid item md={4} xs={12}>
//             <HowToMeasure measureName={measure.name} />
//           </Grid>
//         </Grid>
//       </form>
//     );
//   }
// );

// import { Grid, Typography, FormControl, Box, Tooltip } from "@mui/material";
// import { useImperativeHandle, forwardRef, useRef } from "react";

// import { useStaticTranslation } from "../../../hooks/UseTranslation";
// import {
//   Measure,
//   MeasureType,
// } from "../../../services/core-service/interfaces";
// import HowToMeasure from "../how-to-measure/HowToMeasure";

// import { MeasureChoice } from "./MeasureChoice";
// import { MeasureInput } from "./MeasureInput";
// import { MeasureSkeletonForm } from "./MeasureSkeletonForm";

// export interface MeasureFormProps {
//   measures: Measure[] | undefined; // Теперь массив
//   values?: string[]; // Значения для всех элементов массива
//   onValuesChange: (values: string[] | undefined) => void; // Теперь меняем массив значений
// }

// export interface MeasureFormHandle {
//   submitForm: () => void;
// }

// export const MeasureForm = forwardRef<MeasureFormHandle, MeasureFormProps>(
//   ({ measures, values = [], onValuesChange }, ref) => {
//     const { t: tStatic } = useStaticTranslation();
//     const formRef = useRef<HTMLFormElement>(null);

//     useImperativeHandle(ref, () => ({
//       submitForm: () => {
//         if (formRef.current) {
//           formRef.current.dispatchEvent(
//             new Event("submit", { cancelable: true, bubbles: true })
//           );
//         }
//       },
//     }));

//     if (!measures || measures.length === 0) {
//       return <MeasureSkeletonForm />;
//     }

//     // Обработчик изменения значений в массиве
//     const handleValueChange = (index: number, newValue: string | undefined) => {
//       const updatedValues = [...values];
//       updatedValues[index] = newValue || "";
//       onValuesChange(updatedValues);
//     };

//     return (
//       <form
//         ref={formRef}
//         onSubmit={(event) => {
//           event.preventDefault();
//         }}
//       >
//         <Box sx={{ flexGrow: 1 }}>
//           <Grid container spacing={3}>
//             {measures.map((measure, index) => {
//               const measureName =
//                 measure.name.charAt(0).toUpperCase() + measure.name.slice(1);
//               const measureDescription =
//                 "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut, incidunt!";

//               return (
//                 <Grid key={measure.name} item md={12} xs={12}>
//                   <Tooltip title={measureDescription}>
//                     <Typography gutterBottom variant="h5" component="div">
//                       {measureName}
//                     </Typography>
//                   </Tooltip>
//                   <Grid container sx={{ mt: 1 }}>
//                     <Grid item md={8} xs={12}>
//                       <FormControl fullWidth required>
//                         {measure.type === MeasureType.Boolean ? (
//                           <MeasureChoice
//                             name={measure.name}
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value.toString())
//                             }
//                           />
//                         ) : measure.type === MeasureType.Number ||
//                           measure.type === MeasureType.String ? (
//                           <MeasureInput
//                             name={measure.name}
//                             options={measure.options}
//                             type={measure.type}
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value)
//                             }
//                           />
//                         ) : (
//                           <>{tStatic("measures.form.unsuported")}</>
//                         )}
//                       </FormControl>
//                     </Grid>
//                     <Grid item md={4} xs={12}>
//                       <HowToMeasure measureName={measure.name} />
//                     </Grid>
//                   </Grid>
//                 </Grid>
//               );
//             })}
//           </Grid>
//         </Box>
//       </form>
//     );
//   }
// );

// import { Grid, Typography, FormControl, Box, Tooltip } from "@mui/material";
// import { useImperativeHandle, forwardRef, useRef } from "react";

// import { useStaticTranslation } from "../../../hooks/UseTranslation";
// import {
//   Measure,
//   MeasureType,
// } from "../../../services/core-service/interfaces";
// import HowToMeasure from "../how-to-measure/HowToMeasure";

// import { MeasureChoice } from "./MeasureChoice";
// import { MeasureInput } from "./MeasureInput";
// import { MeasureSkeletonForm } from "./MeasureSkeletonForm";

// export interface MeasureFormProps {
//   measures: Measure[] | undefined;
//   values?: string[];
//   onValuesChange: (values: string[] | undefined) => void;
// }

// export interface MeasureFormHandle {
//   submitForm: () => void;
// }

// export const MeasureForm = forwardRef<MeasureFormHandle, MeasureFormProps>(
//   ({ measures, values = [], onValuesChange }, ref) => {
//     const { t: tStatic } = useStaticTranslation();
//     const formRef = useRef<HTMLFormElement>(null);

//     useImperativeHandle(ref, () => ({
//       submitForm: () => {
//         if (formRef.current) {
//           formRef.current.dispatchEvent(
//             new Event("submit", { cancelable: true, bubbles: true })
//           );
//         }
//       },
//     }));

//     if (!measures || measures.length === 0) {
//       return <MeasureSkeletonForm />;
//     }

//     // Обработчик изменения значений
//     const handleValueChange = (index: number, newValue: string | undefined) => {
//       const updatedValues = [...values];
//       updatedValues[index] = newValue || "";
//       onValuesChange(updatedValues);
//     };

//     // Обработчик для футов и дюймов
//     const handleFeetInchesChange = (
//       index: number,
//       feet: number,
//       inches: number
//     ) => {
//       const cm = feet * 30.48 + inches * 2.54;
//       handleValueChange(index, cm.toFixed(2));
//     };

//     // Список `measures`, которые должны использовать футы и дюймы
//     const feetInchesMeasures = ["height", "wing_span", "long_jump"];

//     return (
//       <form
//         ref={formRef}
//         onSubmit={(event) => {
//           event.preventDefault();
//         }}
//       >
//         <Box sx={{ flexGrow: 1 }}>
//           <Grid container spacing={3}>
//             {measures.map((measure, index) => {
//               const measureName =
//                 measure.name.charAt(0).toUpperCase() + measure.name.slice(1);
//               const measureDescription =
//                 "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ut, incidunt!";

//               return (
//                 <Grid key={measure.name} item md={12} xs={12}>
//                   <Tooltip title={measureDescription}>
//                     <Typography gutterBottom variant="h5" component="div">
//                       {measureName}
//                     </Typography>
//                   </Tooltip>
//                   <Grid container sx={{ mt: 1 }}>
//                     <Grid item md={8} xs={12}>
//                       <FormControl fullWidth required>
//                         {measure.options && measure.options.length > 0 ? (
//                           // Если у measure есть options, рендерим Select (например, Somatotype)
//                           <MeasureInput
//                             name={measure.name}
//                             options={measure.options}
//                             type={MeasureType.String}
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value)
//                             }
//                           />
//                         ) : feetInchesMeasures.includes(measure.name) ? (
//                           // Если параметр в списке, рендерим два инпута (футы и дюймы)
//                           <MeasureInput
//                             name={measure.name}
//                             type={measure.type}
//                             size="small"
//                             value={values[index] || ""}
//                             isFeetInches={true}
//                             onFeetInchesChange={(feet, inches) =>
//                               handleFeetInchesChange(index, feet, inches)
//                             }
//                           />
//                         ) : measure.type === MeasureType.Boolean ? (
//                           <MeasureChoice
//                             name={measure.name}
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value.toString())
//                             }
//                           />
//                         ) : (
//                           <MeasureInput
//                             name={measure.name}
//                             options={measure.options}
//                             type={measure.type}
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value)
//                             }
//                           />
//                         )}
//                       </FormControl>
//                     </Grid>
//                     <Grid item md={4} xs={12}>
//                       <HowToMeasure measureName={measure.name} />
//                     </Grid>
//                   </Grid>
//                 </Grid>
//               );
//             })}
//           </Grid>
//         </Box>
//       </form>
//     );
//   }
// );

// import { Grid, Typography, FormControl, Box, Tooltip } from "@mui/material";
// import { useImperativeHandle, forwardRef, useRef } from "react";

// // import { useStaticTranslation } from "../../../hooks/UseTranslation";
// import { useUnitSwitcherStore } from "../../../hooks/UseUnitSwitcherStore";
// import {
//   Measure,
//   MeasureType,
// } from "../../../services/core-service/interfaces";
// import { useMeasureStepperStore } from "../../../stores/MeasureStepperStore";
// import HowToMeasure from "../how-to-measure/HowToMeasure";

// import { MeasureChoice } from "./MeasureChoice";
// import { MeasureInput } from "./MeasureInput";
// import { MeasureSkeletonForm } from "./MeasureSkeletonForm";

// export interface MeasureFormProps {
//   measures: Measure[] | undefined;
//   values?: string[];
//   onValuesChange: (values: string[] | undefined) => void;
// }

// export interface MeasureFormHandle {
//   submitForm: () => void;
// }

// const labelMap: Record<string, string> = {
//   shuttle_run: "Motor skills and agility test",
//   kick: "Coordination test 2",
//   throw: "Coordination test 1",
// };

// const getDisplayLabel = (name: string) =>
//   labelMap[name.toLowerCase()] ??
//   name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

// export const MeasureForm = forwardRef<MeasureFormHandle, MeasureFormProps>(
//   ({ measures, values = [], onValuesChange }, ref) => {
//     // const { t: tStatic } = useStaticTranslation();
//     const formRef = useRef<HTMLFormElement>(null);
//     const unitSystem = useUnitSwitcherStore((state) => state.unitSystem);
//     const { isFinalStep } = useMeasureStepperStore();

//     useImperativeHandle(ref, () => ({
//       submitForm: () => {
//         if (formRef.current) {
//           formRef.current.dispatchEvent(
//             new Event("submit", { cancelable: true, bubbles: true })
//           );
//         }
//       },
//     }));

//     if (!measures || measures.length === 0) {
//       return <MeasureSkeletonForm />;
//     }

//     const handleValueChange = (index: number, newValue: string | undefined) => {
//       const updatedValues = [...values];
//       updatedValues[index] = newValue || "";
//       onValuesChange(updatedValues);
//     };

//     return (
//       <form
//         ref={formRef}
//         onSubmit={(event) => {
//           event.preventDefault();
//         }}
//       >
//         <Box sx={{ flexGrow: 1 }}>
//           <Grid container spacing={3}>
//             {isFinalStep() && (
//               <Grid item xs={12}>
//                 <Typography
//                   variant="body1"
//                   color="text.secondary"
//                   sx={{ mb: 2 }}
//                 >
//                   * The next three measurements require specialized equipment.
//                   If interested, please submit a request, and we’ll contact you
//                   to arrange an in-person assessment.
//                 </Typography>
//               </Grid>
//             )}
//             {measures.map((measure, index) => {
//               // const measureName =
//               //   measure.name.charAt(0).toUpperCase() + measure.name.slice(1);
//               const measureName = getDisplayLabel(measure.name);
//               const measureDescription = "Here goes measure description";

//               return (
//                 <Grid key={measure.name} item md={12} xs={12}>
//                   <Tooltip title={measureDescription}>
//                     <Typography gutterBottom variant="h5" component="div">
//                       {measureName}
//                     </Typography>
//                   </Tooltip>
//                   <Grid container sx={{ mt: 1 }}>
//                     <Grid item md={8} xs={12}>
//                       <FormControl fullWidth required>
//                         {measure.type === MeasureType.Boolean ? (
//                           <MeasureChoice
//                             name={measure.name}
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value.toString())
//                             }
//                           />
//                         ) : (
//                           <MeasureInput
//                             name={measure.name}
//                             options={measure.options}
//                             type={
//                               measure.type as
//                                 | MeasureType.Number
//                                 | MeasureType.String
//                             }
//                             size="small"
//                             value={values[index] || ""}
//                             onChange={(value) =>
//                               handleValueChange(index, value)
//                             }
//                             unitSystem={unitSystem}
//                           />
//                         )}
//                       </FormControl>
//                     </Grid>

//                     {!labelMap[measure.name.toLowerCase()] && (
//                       <Grid item md={4} xs={12}>
//                         <HowToMeasure measureName={measure.name} />
//                       </Grid>
//                     )}
//                   </Grid>
//                   {/* CASE2 */}
//                 </Grid>
//               );
//             })}
//           </Grid>
//         </Box>
//       </form>
//     );
//   }
// );

import { Grid, Typography, FormControl, Box, Tooltip } from "@mui/material";
import { useImperativeHandle, forwardRef, useRef } from "react";

import { useUnitSwitcherStore } from "../../../hooks/UseUnitSwitcherStore";
import {
  Measure,
  MeasureType,
} from "../../../services/core-service/interfaces";
import { useMeasureStepperStore } from "../../../stores/MeasureStepperStore";
import HowToMeasure from "../how-to-measure/HowToMeasure";

import { MeasureChoice } from "./MeasureChoice";
import { MeasureInput } from "./MeasureInput";
import { MeasureSkeletonForm } from "./MeasureSkeletonForm";

export interface MeasureFormProps {
  measures: Measure[] | undefined;
  values?: string[];
  onValuesChange: (values: string[] | undefined) => void;
}

export interface MeasureFormHandle {
  submitForm: () => void;
}

const labelMap: Record<string, string> = {
  shuttle_run: "Agility test",
  kick: "Coordination test",
  throw: "Motor skills test",
};

const getDisplayLabel = (name: string) =>
  labelMap[name.toLowerCase()] ??
  name.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

export const MeasureForm = forwardRef<MeasureFormHandle, MeasureFormProps>(
  ({ measures, values = [], onValuesChange }, ref) => {
    const formRef = useRef<HTMLFormElement>(null);
    const unitSystem = useUnitSwitcherStore((state) => state.unitSystem);
    const { isFinalStep } = useMeasureStepperStore();

    useImperativeHandle(ref, () => ({
      submitForm: () => {
        if (formRef.current) {
          formRef.current.dispatchEvent(
            new Event("submit", { cancelable: true, bubbles: true })
          );
        }
      },
    }));

    if (!measures || measures.length === 0) {
      return <MeasureSkeletonForm />;
    }

    const handleValueChange = (index: number, newValue: string | undefined) => {
      const updatedValues = [...values];
      updatedValues[index] = newValue || "";
      onValuesChange(updatedValues);
    };

    //BLOCKED MEASURES
    const lockedMeasures = ["shuttle_run", "kick", "throw"];

    return (
      <form
        ref={formRef}
        onSubmit={(event) => {
          event.preventDefault();
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
          <Grid container spacing={3}>
            {isFinalStep() && (
              <Grid item xs={12}>
                <Typography
                  variant="body1"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  * The next three measurements require specialized equipment.
                  If interested, please submit a request, and we’ll contact you
                  to arrange an in-person assessment.
                </Typography>
              </Grid>
            )}
            {measures.map((measure, index) => {
              const measureName = getDisplayLabel(measure.name);
              const measureDescription = "Here goes measure description";

              const isLocked = lockedMeasures.includes(
                measure.name.toLowerCase()
              );

              return (
                <Grid key={measure.name} item md={12} xs={12}>
                  <Tooltip title={measureDescription}>
                    <Typography gutterBottom variant="h5" component="div">
                      {measureName}
                    </Typography>
                  </Tooltip>

                  <Grid container sx={{ mt: 1 }}>
                    <Grid item md={8} xs={12}>
                      <FormControl fullWidth required>
                        {measure.type === MeasureType.Boolean ? (
                          <MeasureChoice
                            name={measure.name}
                            size="small"
                            value={values[index] || ""}
                            onChange={(value) =>
                              handleValueChange(index, value.toString())
                            }
                            disabled={isLocked}
                          />
                        ) : (
                          <MeasureInput
                            name={measure.name}
                            options={measure.options}
                            type={
                              measure.type as
                                | MeasureType.Number
                                | MeasureType.String
                            }
                            size="small"
                            value={values[index] || ""}
                            onChange={(value) =>
                              handleValueChange(index, value)
                            }
                            unitSystem={unitSystem}
                            placeholder={isLocked ? "LOCKED" : undefined}
                            disabled={isLocked}
                            sx={
                              isLocked
                                ? {
                                    "& .MuiInputBase-root": {
                                      backgroundColor: "#f2f2f2",
                                      color: "#888",
                                    },
                                  }
                                : {}
                            }
                          />
                        )}
                      </FormControl>
                    </Grid>

                    {!labelMap[measure.name.toLowerCase()] && (
                      <Grid item md={4} xs={12}>
                        <HowToMeasure measureName={measure.name} />
                      </Grid>
                    )}
                  </Grid>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      </form>
    );
  }
);
