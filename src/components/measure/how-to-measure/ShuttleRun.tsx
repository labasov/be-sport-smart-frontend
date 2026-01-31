import { Box, Typography } from "@mui/material";
import React from "react";

const ShuttleRun: React.FC = () => {
  return (
    <Box px={1.5}>
      <Typography paragraph>
        Shuttle Run continues to assess motor skills along with agility.
      </Typography>
      <Typography paragraph>
        Locomotor skills propel individual up, down, back, forth, or sideways –
        as in running.
      </Typography>
      <Typography paragraph>
        Non-locomotor skills involve special awareness and movements around the
        axis of the body – as in bending, twisting, and lifting.
      </Typography>
      <Typography paragraph>
        Agility is the ability to rapidly accelerate, decelerate, and change
        direction.
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        <strong>Measure:</strong>
      </Typography>
      <ul>
        <li>Draw two lines with 32 feet 10 inches or 10 meters in between.</li>
        <li>
          Place two tennis balls or baseballs slightly apart behind the line
          opposite to the starting line.
        </li>
        <li>
          On “Take Your Mark, Go” have a slow test run:
          <ol>
            <li>Run to get the first ball.</li>
            <li>Run back placing it behind the starting line.</li>
            <li>Run to get the second ball.</li>
            <li>
              Run back past the starting line while holding the second ball in
              your hand.
            </li>
          </ol>
        </li>
        <li>
          Perform two runs as fast as you can, with a couple of minutes rest in
          between.
        </li>
        <li>Record the best time in seconds.</li>
        <li>
          Be careful not to step on any of the balls during your runs. If you
          don’t have tennis balls or baseballs, you can use small cups.
        </li>
      </ul>
      {/* <Typography paragraph sx={{ pl: 2 }}>
        • Draw two lines with 32 feet 10 inches or 10 meters in between.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Place two tennis balls or baseballs slightly apart behind the line
        opposite to the starting line.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • On “Take Your Mark, Go” have a slow test run:
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;- Run to get the first ball.
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;- Run back placing it behind the starting line.
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;- Run to get the second ball.
        <br />
        &nbsp;&nbsp;&nbsp;&nbsp;- Run back past the starting line while holding
        the second ball in your hand.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Perform two runs as fast as you can, with a couple of minutes rest in
        between.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Record the best time in seconds.
      </Typography>
      <Typography paragraph sx={{ pl: 2 }}>
        • Be careful not to step on any of the balls during your runs. If you
        don’t have tennis balls or baseballs, you can use small cups.
      </Typography> */}
    </Box>
  );
};

export default ShuttleRun;
