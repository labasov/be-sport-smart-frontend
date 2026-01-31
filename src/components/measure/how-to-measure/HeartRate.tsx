import { Box, Typography } from "@mui/material";
import React from "react";

const HeartRate: React.FC = () => {
  return (
    <Box p={1.5}>
      <Typography paragraph>
        There are four most commonly used methods of estimating VO2max: Resting
        Heart Rate, One Mile Walk, Three Minute Step Test, and 1.5 Mile
        Run/Walk. Exercise tests are considered more accurate, but slow heart
        rate at rest, if not related to a medical condition, is usually an
        indicator of better oxygen distribution.
      </Typography>
      <Typography paragraph>
        Aerobic endurance can be improved through training as delivering more
        oxygen to muscles will make significant difference for some sports, but
        not every sport has high demand for endurance.
      </Typography>
      <Typography paragraph>
        <strong>Measure:</strong> take the athlete’s heart rate after resting
        for at least 15 minutes, or 30 minutes after an intense exercise, and
        record the number of heart beats per minute.
      </Typography>
      <Typography paragraph>
        <strong>BeSportSmart’s advice:</strong> Consider VO2max indicators,
        which can make a difference in equally trained athletes
      </Typography>
    </Box>
  );
};

export default HeartRate;
