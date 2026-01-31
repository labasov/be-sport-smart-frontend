import { Box, Typography } from "@mui/material";
import React from "react";

const Age: React.FC = () => {
  return (
    <Box p={1.5}>
      <Typography variant="body1" paragraph>
        With research showing no direct link between early sport involvement and
        long-term success, the primary focus before age 8 should be on fostering
        love for physical activity
      </Typography>
      <Typography variant="body1" paragraph>
        After the athlete turns 8, combination of physical and mental
        characteristics chosen sport demands will be age specific
      </Typography>
    </Box>
  );
};

export default Age;
