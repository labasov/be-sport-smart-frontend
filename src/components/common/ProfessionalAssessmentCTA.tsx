import CloseIcon from "@mui/icons-material/Close";
import {
  Button,
  Modal,
  Box,
  Typography,
  TextField,
  Dialog,
  IconButton,
  DialogContent,
} from "@mui/material";
import { keyframes } from "@mui/system";
import { Check as CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const modalStyle = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  borderRadius: "8px",
  boxShadow: 24,
  p: 4,
};

const bob = keyframes`
  0%, 100% { transform: translate(-50%, 0); }
  50% { transform: translate(-50%, -5px); }
`;

export default function ProfessionalAssessmentCTA() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "success">("form");
  const [form, setForm] = useState({ name: "", email: "", phone: "", zip: "" });

  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setStep("form");
    setOpen(false);
  };

  const handleSuccessClose = () => {
    setStep("form");
    setOpen(false);
    navigate("/");
  };

  return (
    <>
      <Button
        aria-label="I need professional assessment"
        variant="contained"
        onClick={() => setOpen(true)}
        sx={{
          position: "fixed",
          left: "50%",
          bottom: 32,
          zIndex: 5,
          color: "black",
          backgroundColor: "#d7b162",
          padding: "10px 24px",
          borderRadius: "999px",
          boxShadow: 6,
          animation: `${bob} 1.8s ease-in-out infinite`,
          transition: "transform 0.2s ease",
          transform: "translate(-50%, 0)",
          "&:hover": {
            transform: "translate(-50%, 0) scale(1.05)",
            backgroundColor: "#d7b162",
          },
        }}
      >
        I need in-person assessment
      </Button>

      <Modal open={open} onClose={handleClose}>
        <Box sx={{ ...modalStyle, position: "relative" }}>
          <IconButton
            onClick={handleClose}
            sx={{
              position: "absolute",
              top: 8,
              right: 8,
              color: "#666",
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "scale(1.2)",
                color: "#000",
              },
            }}
          >
            <CloseIcon sx={{ fontSize: 20 }} />
          </IconButton>

          {step === "form" ? (
            <>
              <Typography
                variant="h6"
                gutterBottom
                align="center"
                sx={{ mb: 5 }}
              >
                Professional Assessment
              </Typography>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // здесь отправка формы
                  setStep("success");
                }}
              >
                <TextField
                  fullWidth
                  name="name"
                  label="First Name"
                  required
                  value={form.name}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  name="email"
                  label="Email"
                  required
                  value={form.email}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  name="phone"
                  label="Phone Number"
                  required
                  value={form.phone}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />
                <TextField
                  fullWidth
                  name="zip"
                  label="ZIP Code"
                  required
                  value={form.zip}
                  onChange={handleInputChange}
                  sx={{ mb: 2 }}
                />

                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: 3,
                  }}
                >
                  <Button
                    variant="outlined"
                    onClick={handleClose}
                    sx={{
                      color: "#d7b162",
                      borderColor: "#d7b162",
                      "&:hover": {
                        transform: "scale(1.05)",
                        borderColor: "#d7b162",
                        backgroundColor: "transparent",
                      },
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      color: "black",
                      backgroundColor: "#d7b162",
                      "&:hover": {
                        transform: "scale(1.05)",
                        backgroundColor: "#d7b162",
                      },
                    }}
                  >
                    Submit
                  </Button>
                </Box>
              </form>
            </>
          ) : (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 2,
              }}
            >
              <CheckIcon size={100} color="green" />
              <Typography variant="h6" gutterBottom>
                Thank you!
              </Typography>
              <Typography>
                Your data has been successfully received.
                <br />
                We’re currently processing requests for Houston, Austin, San
                Antonio, and Dallas, and will contact you with the date and time
                of assessment in your area.
              </Typography>
              <Button
                sx={{
                  color: "#d7b162",
                  borderColor: "#d7b162",
                  mt: 3,
                  "&:hover": {
                    transform: "scale(1.05)",
                    borderColor: "#d7b162",
                    backgroundColor: "transparent",
                  },
                }}
                variant="outlined"
                onClick={handleSuccessClose}
              >
                Close
              </Button>
            </Box>
          )}
        </Box>
      </Modal>
    </>
  );
}
