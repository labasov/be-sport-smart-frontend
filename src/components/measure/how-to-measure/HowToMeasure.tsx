// import {
//   Button,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   useMediaQuery,
// } from "@mui/material";
// import { Question as QuestionIcon } from "@phosphor-icons/react/dist/ssr/Question";
// import React, { useState } from "react";

// import {
//   useDynamicTranslation,
//   useStaticTranslation,
// } from "../../../hooks/UseTranslation";
// // import { YoutubeEmbed } from "../../common/youtube-embed/YoutubeEmbed";

// interface ButtonWithDialogProps {
//   measureName: string;
// }

// const ButtonWithDialog: React.FC<ButtonWithDialogProps> = ({ measureName }) => {
//   const { t: tDynamic } = useDynamicTranslation();
//   const { t: tStatic } = useStaticTranslation();
//   const isMobile = useMediaQuery("(max-width:600px)");
//   const [isOpen, setIsOpen] = useState(false);

//   const handleOpenDialog = () => {
//     setIsOpen(true);
//   };

//   const handleCloseDialog = () => {
//     setIsOpen(false);
//   };

//   const youtubeEmbdedId = tDynamic(`measures.${measureName}.youtubeEmbdedId`);

//   return (
//     <>
//       <Button
//         color="info"
//         fullWidth
//         onClick={handleOpenDialog}
//         startIcon={<QuestionIcon fontSize="var(--icon-fontSize-md)" />}
//         variant="text"
//       >
//         {tStatic("measure.form.help")}
//       </Button>
//       <Dialog open={isOpen} maxWidth="md" onClose={handleCloseDialog}>
//         <DialogTitle>
//           {tStatic("measure.form.howToMeasure", { measureName: measureName })}
//         </DialogTitle>
//         <DialogContent
//           sx={{ paddingBottom: 0, minWidth: isMobile ? "310px" : "650px" }}
//         >
//           {/* {!!youtubeEmbdedId && (
//               <YoutubeEmbed
//                 embedId={youtubeEmbdedId}
//                 titleKey={tDynamic(`measures.${measureName}.name`)}
//               />
//             )} */}
//           <img src={measureName} width="100%" />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseDialog}>
//             {tStatic("common.actions.close")}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// };

// export default ButtonWithDialog;

// import {
//   Button,
//   Dialog,
//   DialogActions,
//   DialogContent,
//   DialogTitle,
//   useMediaQuery,
// } from "@mui/material";
// import { Question as QuestionIcon } from "@phosphor-icons/react/dist/ssr/Question";
// import React, { useState } from "react";

// import {
//   useDynamicTranslation,
//   useStaticTranslation,
// } from "../../../hooks/UseTranslation";
// // import { YoutubeEmbed } from "../../common/youtube-embed/YoutubeEmbed";

// interface ButtonWithDialogProps {
//   measureName: string;
// }

// const ButtonWithDialog: React.FC<ButtonWithDialogProps> = ({ measureName }) => {
//   const { t: tDynamic } = useDynamicTranslation();
//   const { t: tStatic } = useStaticTranslation();
//   const isMobile = useMediaQuery("(max-width:600px)");
//   const [isOpen, setIsOpen] = useState(false);

//   const handleOpenDialog = () => {
//     setIsOpen(true);
//   };

//   const handleCloseDialog = () => {
//     setIsOpen(false);
//   };

//   const youtubeEmbdedId = tDynamic(`measures.${measureName}.youtubeEmbdedId`);

//   return (
//     <>
//       <Button
//         color="info"
//         fullWidth
//         onClick={handleOpenDialog}
//         startIcon={<QuestionIcon fontSize="var(--icon-fontSize-md)" />}
//         variant="text"
//       >
//         {tStatic("measure.form.help")}
//       </Button>
//       <Dialog open={isOpen} maxWidth="md" onClose={handleCloseDialog}>
//         <DialogTitle>
//           {tStatic("measure.form.howToMeasure", { measureName: measureName })}
//         </DialogTitle>
//         <DialogContent
//           sx={{ paddingBottom: 0, minWidth: isMobile ? "310px" : "650px" }}
//         >
//           {/* {!!youtubeEmbdedId && (
//               <YoutubeEmbed
//                 embedId={youtubeEmbdedId}
//                 titleKey={tDynamic(`measures.${measureName}.name`)}
//               />
//             )} */}
//           <img src={measureName} width="100%" />
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleCloseDialog}>
//             {tStatic("common.actions.close")}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// };

// export default ButtonWithDialog;

import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  useMediaQuery,
  Box,
  Typography,
} from "@mui/material";
import { Question as QuestionIcon } from "@phosphor-icons/react/dist/ssr/Question";
import React, { useState } from "react";

import { useStaticTranslation } from "../../../hooks/UseTranslation";

import Age from "./Age";
import BloodType from "./BloodType";
import Gender from "./Gender";
import HeartRate from "./HeartRate";
import Height from "./Height";
import Jawline from "./Jawline";
import LongJump from "./LongJump";
import ShuttleRun from "./ShuttleRun";
import Somatotype from "./Somatotype";
import ThrowKick from "./ThrowKick";
import Weight from "./Weight";
import WingSpan from "./WingSpan";

interface ButtonWithDialogProps {
  measureName: string;
}

const ButtonWithDialog: React.FC<ButtonWithDialogProps> = ({ measureName }) => {
  const { t: tStatic } = useStaticTranslation();
  const isMobile = useMediaQuery("(max-width:600px)");
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenDialog = () => setIsOpen(true);
  const handleCloseDialog = () => setIsOpen(false);

  const measureComponentMap: Record<string, React.ReactNode> = {
    age: <Age />,
    blood_type: <BloodType />,
    gender: <Gender />,
    resting_hr: <HeartRate />,
    height: <Height />,
    jawline: <Jawline />,
    long_jump: <LongJump />,
    shuttle_run: <ShuttleRun />,
    somatotype: <Somatotype />,
    kick: <ThrowKick />,
    throw: <ThrowKick />,
    weight: <Weight />,
    wing_span: <WingSpan />,
  };

  return (
    <>
      <Button
        color="info"
        fullWidth
        onClick={handleOpenDialog}
        endIcon={<QuestionIcon fontSize="var(--icon-fontSize-md)" />}
        variant="text"
      >
        {tStatic("measure.form.help")}
      </Button>
      <Dialog open={isOpen} maxWidth="md" onClose={handleCloseDialog}>
        <DialogTitle style={{ textAlign: "center", marginBottom: "30px" }}>
          {/* {tStatic("measure.form.howToMeasure", {
            measureName: measureName,
          })} */}
          {measureName}
        </DialogTitle>
        <DialogContent
          sx={{
            paddingBottom: 0,
            minWidth: isMobile ? "310px" : "850px",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            gap: 2,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: "400px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={`/assets/${measureName}.png`}
              alt={measureName}
              style={{ width: "100%", height: "auto", borderRadius: "20px" }}
            />
          </Box>
          <Box sx={{ width: "400px" }}>
            {measureComponentMap[measureName] ?? (
              <Typography variant="body2">
                {tStatic("measure.form.noInstructions")}
              </Typography>
            )}
          </Box>
        </DialogContent>

        <DialogActions>
          <Button
            color="primary"
            variant="contained"
            size="small"
            onClick={handleCloseDialog}
            style={{
              color: "black",
              backgroundColor: "#d7b162",
              border: "1px solid #d7b162",
            }}
          >
            {tStatic("common.actions.close")}
          </Button>
          {/* <Button onClick={handleCloseDialog}>
            {tStatic("common.actions.close")}
          </Button> */}
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ButtonWithDialog;
