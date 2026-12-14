// import { InputLabel, TextField, Box, Select, MenuItem } from "@mui/material";
// import React, { useState } from "react";

// import { MeasureType } from "../../../services/core-service/interfaces";

// interface MeasureInputProps {
//   name: string;
//   options?: string[];
//   type: MeasureType.Number | MeasureType.String;
//   size: "small" | "medium";
//   onChange?: (value: string) => void;
//   value?: string;
//   unitSystem: "metric" | "us";
//   placeholder?: string;
//   disabled?: boolean;
//   sx?: any;
// }

// export const MeasureInput: React.FC<MeasureInputProps> = ({
//   name,
//   options = [],
//   type,
//   size,
//   value,
//   onChange,
//   unitSystem,
//   placeholder,
//   disabled,
//   sx,
// }) => {
//   // const label = name;
//   const labelMap: Record<string, string> = {
//     shuttle_run: "Agility Test",
//     kick: "Motor Skills Test",
//     throw: "Coordination Test",
//   };
//   const key = name.toLowerCase();
//   const label = labelMap[key] || name;
//   const [feet, setFeet] = useState<number | "">("");
//   const [inches, setInches] = useState<number | "">("");
//   const [weightLbs, setWeightLbs] = useState(
//     value ? (parseFloat(value) * 2.20462).toFixed(2) : ""
//   );
//   if (unitSystem === "metric") {
//     return options.length > 0 ? (
//       <>
//         <InputLabel>{label}</InputLabel>
//         <Select
//           label={label}
//           name={name}
//           size={size}
//           value={value}
//           required
//           onChange={(event) => onChange && onChange(event.target.value)}
//         >
//           {options.map((option) => (
//             <MenuItem key={option} value={option}>
//               {option}
//             </MenuItem>
//           ))}
//         </Select>
//       </>
//     ) : (
//       <TextField
//         type={type === MeasureType.String ? "text" : "number"}
//         // label={label === "height" ? "Cm" : label}
//         label={disabled ? undefined : label}
//         placeholder={placeholder}
//         size={size}
//         value={value}
//         required
//         disabled={disabled}
//         onChange={(event) => onChange && onChange(event.target.value)}
//         sx={{
//           ...sx,
//           ...(disabled && {
//             "& .MuiInputBase-root": {
//               backgroundColor: "#f2f2f2",
//               color: "#888",
//             },
//           }),
//         }}
//       />
//     );
//   }

//   if (unitSystem === "us") {
//     if (name === "height" || name === "wing_span" || name === "long_jump") {
//       return (
//         <Box display="flex" gap={1}>
//           <TextField
//             type="number"
//             label="Feet"
//             size={size}
//             value={feet}
//             required
//             onChange={(e) => {
//               const inputValue = e.target.value;
//               if (inputValue === "") {
//                 setFeet("");
//                 const cm = (inches || 0) * 2.54;
//                 onChange && onChange(cm.toFixed(2));
//               } else {
//                 const newFeet = parseInt(inputValue, 10);
//                 if (!isNaN(newFeet)) {
//                   setFeet(newFeet);
//                   const cm = newFeet * 30.48 + (inches || 0) * 2.54;
//                   onChange && onChange(cm.toFixed(2));
//                 }
//               }
//             }}
//           />

//           <TextField
//             type="number"
//             label="Inches"
//             size={size}
//             value={inches}
//             required
//             onChange={(e) => {
//               const inputValue = e.target.value;
//               if (inputValue === "") {
//                 setInches("");
//                 const cm = (feet || 0) * 30.48;
//                 onChange && onChange(cm.toFixed(2));
//               } else {
//                 const newInches = parseInt(inputValue, 10);
//                 if (!isNaN(newInches)) {
//                   setInches(newInches);
//                   const cm = (feet || 0) * 30.48 + newInches * 2.54;
//                   onChange && onChange(cm.toFixed(2));
//                 }
//               }
//             }}
//           />
//         </Box>
//       );
//     } else if (name === "weight") {
//       return (
//         <TextField
//           type="number"
//           label="Weight (lbs)"
//           size={size}
//           inputProps={{ step: "any" }}
//           required
//           value={weightLbs}
//           onChange={(event) => {
//             const inputValue = event.target.value;

//             if (inputValue === "") {
//               setWeightLbs("");
//               onChange && onChange("");
//               return;
//             }

//             const lbs = parseFloat(inputValue);
//             if (!isNaN(lbs)) {
//               setWeightLbs(lbs.toString());
//               const kg = lbs / 2.20462;
//               onChange && onChange(kg.toFixed(2));
//             }
//           }}
//         />
//       );
//     } else if (options.length > 0) {
//       return (
//         <>
//           <InputLabel>{label}</InputLabel>
//           <Select
//             label={label}
//             name={name}
//             size={size}
//             value={value}
//             required
//             onChange={(event) => onChange && onChange(event.target.value)}
//           >
//             {options.map((option) => (
//               <MenuItem key={option} value={option}>
//                 {option}
//               </MenuItem>
//             ))}
//           </Select>
//         </>
//       );
//     } else {
//       return (
//         <TextField
//           type={type === MeasureType.String ? "text" : "number"}
//           // label={label}
//           label={disabled ? undefined : label}
//           size={size}
//           value={value}
//           required={!disabled}
//           placeholder={placeholder}
//           disabled={disabled}
//           onChange={(event) => onChange && onChange(event.target.value)}
//           sx={{
//             ...sx,
//             ...(disabled && {
//               "& .MuiInputBase-root": {
//                 backgroundColor: "#f2f2f2",
//                 color: "#888",
//               },
//             }),
//           }}
//         />
//       );
//     }
//   }

//   return null;
// };

import { InputLabel, TextField, Box, Select, MenuItem } from "@mui/material";
import React, { useState, useEffect } from "react";

import { useUSUnitConverter } from "../../../hooks/UseUnitConverter";
import { MeasureType } from "../../../services/core-service/interfaces";

interface MeasureInputProps {
  name: string;
  options?: string[];
  type: MeasureType.Number | MeasureType.String;
  size: "small" | "medium";
  onChange?: (value: string) => void;
  value?: string;
  unitSystem: "metric" | "us";
  placeholder?: string;
  disabled?: boolean;
  sx?: any;
}

export const MeasureInput: React.FC<MeasureInputProps> = ({
  name,
  options = [],
  type,
  size,
  value,
  onChange,
  unitSystem,
  placeholder,
  disabled,
  sx,
}) => {
  const labelMap: Record<string, string> = {
    shuttle_run: "Agility Test",
    kick: "Motor Skills Test",
    throw: "Coordination Test",
  };
  const key = name.toLowerCase();
  const label = labelMap[key] || name;

  // Используем хук для конвертации US единиц для height, wing_span, long_jump
  const { feet, inches, setFeet, setInches, shouldUseUSUnits } =
    useUSUnitConverter({
      measureName: name,
      value,
      onChange,
    });

  const [weightLbs, setWeightLbs] = useState("");

  // Инициализация веса в фунтах
  useEffect(() => {
    if (name === "weight" && value && unitSystem === "us" && weightLbs === "") {
      const kg = parseFloat(value);
      if (!isNaN(kg)) {
        setWeightLbs(Math.round(kg * 2.20462).toString());
      }
    }
  }, [value, name, unitSystem]);

  // Метрическая система
  if (unitSystem === "metric") {
    return options.length > 0 ? (
      <>
        <InputLabel>{label}</InputLabel>
        <Select
          label={label}
          name={name}
          size={size}
          value={value}
          required
          onChange={(event) => onChange && onChange(event.target.value)}
        >
          {options.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </Select>
      </>
    ) : (
      <TextField
        type={type === MeasureType.String ? "text" : "number"}
        label={disabled ? undefined : label}
        placeholder={placeholder}
        size={size}
        value={value}
        required
        disabled={disabled}
        onChange={(event) => onChange && onChange(event.target.value)}
        sx={{
          ...sx,
          ...(disabled && {
            "& .MuiInputBase-root": {
              backgroundColor: "#f2f2f2",
              color: "#888",
            },
          }),
        }}
      />
    );
  }

  // Американская система
  if (unitSystem === "us") {
    // Футы и дюймы для height, wing_span, long_jump
    if (shouldUseUSUnits) {
      return (
        <Box display="flex" gap={1}>
          <TextField
            type="number"
            label="Feet"
            size={size}
            value={feet}
            required
            onChange={(e) => {
              const inputValue = e.target.value;
              if (inputValue === "") {
                setFeet("");
              } else {
                const newFeet = parseInt(inputValue, 10);
                if (!isNaN(newFeet)) {
                  setFeet(newFeet);
                }
              }
            }}
          />

          <TextField
            type="number"
            label="Inches"
            size={size}
            value={inches}
            required
            onChange={(e) => {
              const inputValue = e.target.value;
              if (inputValue === "") {
                setInches("");
              } else {
                const newInches = parseInt(inputValue, 10);
                if (!isNaN(newInches)) {
                  setInches(newInches);
                }
              }
            }}
          />
        </Box>
      );
    }

    // Вес в фунтах
    if (name === "weight") {
      return (
        <TextField
          type="number"
          label="Weight (lbs)"
          size={size}
          inputProps={{ step: "1" }} // step="1" для целых чисел
          required
          value={weightLbs}
          onChange={(event) => {
            const inputValue = event.target.value;

            if (inputValue === "") {
              setWeightLbs("");
              onChange && onChange("");
              return;
            }

            const lbs = parseFloat(inputValue);
            if (!isNaN(lbs)) {
              setWeightLbs(inputValue); // Сохраняем как ввел пользователь
              const kg = lbs / 2.20462;
              onChange && onChange(Math.round(kg).toString()); // Округляем кг до целого
            }
          }}
        />
      );
    }

    // Select для options
    if (options.length > 0) {
      return (
        <>
          <InputLabel>{label}</InputLabel>
          <Select
            label={label}
            name={name}
            size={size}
            value={value}
            required
            onChange={(event) => onChange && onChange(event.target.value)}
          >
            {options.map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </Select>
        </>
      );
    }

    // Обычный TextField для остальных случаев
    return (
      <TextField
        type={type === MeasureType.String ? "text" : "number"}
        label={disabled ? undefined : label}
        size={size}
        value={value}
        required={!disabled}
        placeholder={placeholder}
        disabled={disabled}
        onChange={(event) => onChange && onChange(event.target.value)}
        sx={{
          ...sx,
          ...(disabled && {
            "& .MuiInputBase-root": {
              backgroundColor: "#f2f2f2",
              color: "#888",
            },
          }),
        }}
      />
    );
  }

  return null;
};
