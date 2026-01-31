import { Box, Typography } from "@mui/material";
import React from "react";

const WingSpan: React.FC = () => {
  return (
    <Box p={2}>
      <Typography paragraph>
        In sports with rebounding, serving, pitching, spiking or swimming,
        longer arms is an advantage. For some sports arm span doesn’t really
        matter, and in some, it’s an advantage to have shorter arms.
      </Typography>

      <Typography paragraph>
        <strong>Measure:</strong> standing with athlete’s arms extended to the
        sides, parallel to the floor, measure the distance between furthest
        fingertips.
      </Typography>
    </Box>
  );
};

export default WingSpan;
