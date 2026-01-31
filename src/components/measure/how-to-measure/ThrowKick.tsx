import { Box, Typography } from "@mui/material";
import React from "react";

const ThrowKick: React.FC = () => {
  return (
    <Box p={2}>
      <Typography variant="subtitle1" gutterBottom>
        Motor Skills and Coordination
      </Typography>

      <Typography paragraph>
        Motor Skills go hand in hand with coordination, which is the ability to
        execute a sequence of movements efficiently, and accurately, using
        balance, strength, and agility, including handling an object or piece of
        equipment with control, such as kicking, striking, throwing, dribbling,
        or catching.
      </Typography>

      <Typography paragraph>
        Given evaluating coordination requires a more controlled environment and
        specialized equipment, it’s best to have qualified personnel do it for
        you.
      </Typography>

      <Typography variant="body2" fontStyle="italic">
        BSS’s advice: It's not always the size of the dog in the fight, but the
        size of the fight in the dog. Degree of motor skills and coordination
        matters but is sport dependent.
      </Typography>
    </Box>
  );
};

export default ThrowKick;
