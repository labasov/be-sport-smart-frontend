import { Box, Typography } from "@mui/material";
import React from "react";

const Weight: React.FC = () => {
  return (
    <Box px={1.5}>
      <Typography paragraph>
        BeSportSmart uses weight in relation to height to estimate body fat or
        Body Mass Index (BMI) since:
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • Basketball players need quickness, speed, strength, and agility,
        requiring low body fat with increased lean muscle mass.
        <br />
        • Hockey players have long arms and a heavy torso.
        <br />• Tennis players need flexibility, strong wrists, and agility,
        which usually translates into low body fat.
      </Typography>

      <Typography paragraph>
        BMI, however, is not an exact indicator of body fat and has to be
        considered along with body composition/type – somatotype.
      </Typography>

      <Typography paragraph>
        <strong>Measure:</strong> Using a scale, measure the athlete’s weight.
      </Typography>
    </Box>
  );
};

export default Weight;
