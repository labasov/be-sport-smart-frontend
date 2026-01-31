import { Box, Typography } from "@mui/material";
import React from "react";

const Height: React.FC = () => {
  return (
    <Box px={1.5}>
      <Typography paragraph>It’s no secret that:</Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • In gymnastics it is generally preferable to be shorter in stature
        since the athlete’s lower center of gravity allows for better balance
        and the more efficient manipulation of body in the air.
        <br />• In baseball, taller pitchers gain advantages in closer release
        point, steeper pitch angles, and increased velocity due to longer
        strides, given hitters less reaction time
      </Typography>

      <Typography paragraph>
        <strong>Measure:</strong> standing tall, measure the distance between
        the floor and the top of the athlete’s head.
      </Typography>

      <Typography paragraph>
        While it’s only the tip of the iceberg in sport selection, BeSportSmart
        compares the athlete’s projected height to the average height of elite
        athletes.
      </Typography>
    </Box>
  );
};

export default Height;
