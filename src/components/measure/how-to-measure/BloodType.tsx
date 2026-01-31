import { Box, Typography } from "@mui/material";
import React from "react";

const BloodType: React.FC = () => {
  return (
    <Box p={1.5}>
      <Typography paragraph>
        Studies have shown that athletes with O (I in Europe) blood type have
        better endurance performance compared to those with non-O blood types. O
        blood type is just more efficient in oxygen delivery.
      </Typography>
    </Box>
  );
};

export default BloodType;
