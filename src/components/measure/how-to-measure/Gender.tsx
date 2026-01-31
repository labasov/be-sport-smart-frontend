import { Box, Typography } from "@mui/material";
import React from "react";

const Gender: React.FC = () => {
  return (
    <Box px={1.5}>
      <Typography paragraph>
        In September 2023, the American College of Sports Medicine published an
        expert consensus statement on gender differences in athletic
        performance. In short, it stated:
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • Before puberty, gender differences related to athletic performance are
        minimal.
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • During puberty, testosterone levels in males can rise up to 30 times,
        and are about 15 times higher than in females by age 18, causing
        anabolic effects and increased:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;• Skeletal muscle mass, especially fast fibers
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;• Endurance and muscular power
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;• Hemoglobin concentrations and mass
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;• Cardiovascular system volumes
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;• Respiratory system volumes
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;• Body height, limb length, and overall body
        leanness
      </Typography>
    </Box>
  );
};

export default Gender;
