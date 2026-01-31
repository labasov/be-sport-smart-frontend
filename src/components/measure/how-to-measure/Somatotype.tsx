import { Box, Typography } from "@mui/material";
import React from "react";

const Somatotype: React.FC = () => {
  return (
    <Box px={1.5}>
      <Typography paragraph>
        There are three main body types, and all of us have some percentage of
        each, with one body type dominating:
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • Ectomorphs are usually medium to tall and slender with a thin
        physique, have a very fast metabolism and are slow to gain weight and
        muscle. This physiology may make them susceptible to injuries in
        power-focused sports.
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • Endomorphs have some fat on the body, upper arms and thighs, and can
        build strength. Most endomorphs have a higher percentage of body fat
        than the other types, thanks to a slower and endurance-orientated
        metabolism.
      </Typography>

      <Typography paragraph sx={{ pl: 2 }}>
        • Mesomorphs respond well to cardio and resistance training and gain or
        lose weight easily. Male mesomorphs have the V-shaped body with broad
        shoulders, muscular arms and legs, a narrow waist and minimal body fat.
        Female mesomorphs have an hourglass figure and are slim.
      </Typography>

      <Typography paragraph sx={{ mt: 2 }}>
        <strong>BeSportSmart’s advice:</strong> Love your body because you only
        have one, and find a sport that fits you.
      </Typography>
    </Box>
  );
};

export default Somatotype;
