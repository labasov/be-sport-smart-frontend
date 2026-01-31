import { Button, Modal, Box, Typography, TextField } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";

import config from "../../config";
import { useMeasureFlow } from "../../hooks/MeasureFlow/UseMeasureFlow";
import { useMeasureValuesStore } from "../../stores/MeasureValuesStore";

interface AppointmentModalProps {
  open: boolean;
  onClose: () => void;
}

export const AppointmentModal = ({ open, onClose }: AppointmentModalProps) => {
  const { showFinalScreen } = useMeasureFlow();
  const measureValues = useMeasureValuesStore((state) => state.measureValues);
  const formValues: Record<string, string | undefined> = {};
  measureValues.map((el) => (formValues[el.name] = el.value));
  console.log("values:", formValues);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    zipCode: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.zipCode.trim()
    ) {
      alert("Please fill out all required fields.");
      return;
    }
    const payload = {
      phone: formData.email,
      zip: formData.zipCode,
      name: formData.firstName + formData.lastName,
      measureValues: { ...formValues },
    };
    try {
      const response = await axios.post(
        `${config.backend.baseUrl}core/requestAssessment`,
        payload,
        {
          withCredentials: true,
        }
      );
      console.log("Response:", response.data);
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error("Axios error:", error.response?.data || error.message);
      } else if (error instanceof Error) {
        console.error("Error:", error.message);
      } else {
        console.error("Unknown error:", error);
      }
    }

    onClose();
    showFinalScreen();
  };

  return (
    <>
      <Modal open={open} onClose={onClose}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "background.paper",
            boxShadow: 24,
            p: 7,
            borderRadius: 2,
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{ textAlign: "center", marginBottom: "25px" }}
          >
            Please provide your information
          </Typography>

          <TextField
            fullWidth
            label="First Name"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Last Name"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Zip Code"
            name="zipCode"
            value={formData.zipCode}
            onChange={handleChange}
            sx={{ mb: 2 }}
          />

          <Button
            fullWidth
            variant="contained"
            color="primary"
            onClick={handleSubmit}
          >
            Submit
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default AppointmentModal;
