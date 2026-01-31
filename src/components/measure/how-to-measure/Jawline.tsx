import { Box, Typography } from "@mui/material";
import React from "react";

const Jawline: React.FC = () => {
  return (
    <Box p={2}>
      <Typography paragraph>
        Endurance, often defined as athletic ability to resist fatigue and
        sustain high intensity workload for a prolonged period of time, is
        affected by maximum amount of oxygen the body can use during intense
        exercise – VO2max.
      </Typography>
      <Typography paragraph>
        The three main VO2Max factors are oxygen entry, distribution, and
        delivery.
      </Typography>
      <Typography paragraph>
        A "U" shape jawline creates a wider entry than a “V” shape jawline.
      </Typography>
    </Box>
  );
};

export default Jawline;
