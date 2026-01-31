// import { Skeleton } from "@mui/material";
// import CardMedia from "@mui/material/CardMedia";
// import { exists } from "i18next";
// import React from "react";

// import { DynamicNamespace } from "../../constants/LocalizationConstants";
// import { useDynamicTranslation } from "../../hooks/UseTranslation";
// import { useMeasureStepperStore } from "../../stores/MeasureStepperStore";

// export const MeasureImage: React.FC = () => {
//   const { getCurrentMeasures } = useMeasureStepperStore();
//   const currentMeasures = getCurrentMeasures();
//   const { t } = useDynamicTranslation();

//   const imageKeys =
//     currentMeasures !== undefined
//       ? currentMeasures.map((el) => `measures.${el.name}.image`)
//       : ["", "", ""];

//   const images = imageKeys.map((el) =>
//     exists(el, { ns: DynamicNamespace }) ? t(el) : undefined
//   );

//   if (currentMeasures === undefined || images === undefined) {
//     return <Skeleton variant="rectangular" width="100%" height={250} />;
//   }
//   console.log(currentMeasures);

//   return (
//     <CardMedia
//       component="img"
//       image={images[0]}
//       alt={`measures.${currentMeasures[0].name}.name`}
//       sx={{ objectFit: "crop", height: 250 }}
//     />
//   );
// };

// export default MeasureImage;
import { Skeleton } from "@mui/material";
import CardMedia from "@mui/material/CardMedia";
// import { exists } from "i18next";
import React from "react";

// import { DynamicNamespace } from "../../constants/LocalizationConstants";
// import { useDynamicTranslation } from "../../hooks/UseTranslation";
import { useMeasureStepperStore } from "../../stores/MeasureStepperStore";

export const MeasureImage: React.FC = () => {
  const { getCurrentMeasures } = useMeasureStepperStore();
  const currentMeasures = getCurrentMeasures();
  // const { t } = useDynamicTranslation();

  if (!currentMeasures || currentMeasures.length === 0) {
    return <Skeleton variant="rectangular" width="100%" height={250} />;
  }

  // const imageKeys = currentMeasures.map((el) => `measures.${el.name}.image`);

  // const images = imageKeys.map((el) =>
  //   exists(el, { ns: DynamicNamespace }) ? t(el) : undefined
  // );

  return (
    <CardMedia
      component="img"
      // image={images[0] || ""}
      image={"/assets/logo-new-version.webp"}
      alt={`measures.${currentMeasures[0]?.name || "default"}.name`}
      sx={{
        // objectFit: "crop",
        width: 200,
        // px: 2,
        borderRadius: "50%",
        border: "10px solid #d7b162",
        margin: "auto",
      }}
    />
  );
};

export default MeasureImage;
