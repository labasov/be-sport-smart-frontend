import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Modal from "@mui/material/Modal";
import Typography from "@mui/material/Typography";
import * as React from "react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "auto",
  bgcolor: "background.paper",
  border: "none",
  borderRadius: "10px",
  boxShadow: 24,
  p: 6,
};

interface ModalProps {
  open: boolean;
  handleClose: () => void;
}

export default function SystemModal({ open, handleClose }: ModalProps) {
  const handleSelect = (selectedSystem: "Imperial" | "Metric") => {
    localStorage.setItem("measurementSystem", selectedSystem);
  };
  return (
    <div>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h2"
            sx={{ textAlign: "center", marginBottom: "40px" }}
          >
            Which measurement system would you like to use?
          </Typography>
          <Box
            sx={{
              display: "flex",
              gap: "10px",
              justifyContent: "space-around",
            }}
          >
            <Button onClick={() => handleSelect("Imperial")}>
              Imperial system
              <br />
              (feet, pounds, etc.)
            </Button>
            <Button onClick={() => handleSelect("Metric")}>
              Metric system
              <br />
              (meters, kilograms, etc.)
            </Button>
          </Box>
        </Box>
      </Modal>
    </div>
  );
}
