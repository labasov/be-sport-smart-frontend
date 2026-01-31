import {
  Button,
  Modal,
  Box,
  Typography,
  Select,
  MenuItem,
} from "@mui/material";
import React, { useState } from "react";

import { useUnitSwitcherStore } from "../../hooks/UseUnitSwitcherStore";

const UnitSwitcher = () => {
  const { unitSystem, setUnitSystem } = useUnitSwitcherStore();
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Floating settings button in the bottom left */}
      <Button
        variant="contained"
        sx={{
          position: "fixed",
          bottom: 16,
          right: 16,
          color: "black",
          backgroundColor: "#d7b162",
          padding: "10px 20px",

          borderRadius: "30px",
          transition: "transform 0.2s linear",
          "&:hover": {
            transform: "scale(1.05)",
            backgroundColor: "#d7b162",
          },
        }}
        onClick={() => setModalOpen(true)}
      >
        US or Metric
      </Button>

      {/* Modal for unit selection */}
      <Modal open={modalOpen} onClose={() => setModalOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 350,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom sx={{ textAlign: "center" }}>
            Choose Measurement System
          </Typography>
          <Select
            fullWidth
            value={unitSystem}
            onChange={(e) => {
              setUnitSystem(e.target.value as "metric" | "us");
            }}
          >
            <MenuItem value="us">🇺🇸 US (feet, inches, pounds)</MenuItem>
            <MenuItem value="metric">🌍 Metric (cm, kg)</MenuItem>
          </Select>
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 2,
              color: "black",
              backgroundColor: "#d7b162",
              transition: "transform 0.2s linear",
              "&:hover": {
                transform: "scale(1.05)",
                backgroundColor: "#d7b162",
              },
            }}
            onClick={() => setModalOpen(false)}
          >
            Close
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default UnitSwitcher;
