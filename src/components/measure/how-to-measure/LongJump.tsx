import { Box, Typography } from "@mui/material";
import React from "react";

const LongJump: React.FC = () => {
  return (
    <Box px={1.5}>
      <Typography paragraph>
        Long Jump assess explosive power along with motor skills.
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        Explosive power is the ability to generate maximum force
        instantaneously.
      </Typography>

      <Typography paragraph>
        Motor skills can be divided into gross and fine motor skills, or
        locomotor and non-locomotor.
      </Typography>

      <Typography paragraph>
        Gross motor skills involve large muscle groups, used in jumping.
      </Typography>

      <Typography paragraph>
        Fine motor skills use small muscle groups for more precise movements.
      </Typography>

      <Typography variant="subtitle1" gutterBottom>
        <strong>Measure:</strong>
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • Draw a line.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Jump as far as you can with two feet.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Mark where you land.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Repeat two more times.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Measure the furthest jump.
      </Typography>
    </Box>
  );
};

export default LongJump;
