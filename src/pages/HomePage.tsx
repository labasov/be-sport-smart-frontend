// import { Button } from "@mui/material";

// import WithApplicationInsights from "../components/core/telemetry/TelemetryWithAppInsights.tsx";
// import "../styles/home.scss";

// const HomePage = () => {
//   return (
//     <div className="hero-content">
//       <h1 className="hero-title">Be Sport Smart</h1>
//       <Button
//         variant="contained"
//         size="large"
//         href="/evaluation"
//         disableElevation
//         disableRipple
//         sx={{
//           color: "black",
//           backgroundColor: "#d7b162",
//           padding: "5px 40px",
//           fontSize: "20px",
//           transition: "transform 0.2s linear",
//           "&:hover": {
//             transform: "scale(1.05)",
//             backgroundColor: "#d7b162",
//           },
//         }}
//       >
//         Go for it
//       </Button>
//     </div>
//   );
// };

// const HomePageWithTelemetry = WithApplicationInsights(HomePage, "HomePage");

// export default HomePageWithTelemetry;
// Required imports
import {
  Button,
  Modal,
  Box,
  Typography,
  TextField,
  Dialog,
  DialogContent,
} from "@mui/material";
import { Check as CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import "../styles/home.scss";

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

export default function HomePage() {
  const [step, setStep] = useState<
    "none" | "select" | "professional" | "success"
  >("none");

  const [form, setForm] = useState({ name: "", email: "", phone: "", zip: "" });

  const navigate = useNavigate();

  const handleSelfAssessment = () => {
    setStep("none");
    navigate("/evaluation");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="hero-content">
      <h1 className="hero-title">Be Sport Smart</h1>
      <Button
        variant="contained"
        size="large"
        disableElevation
        disableRipple
        onClick={() => setStep("select")}
        sx={{
          color: "black",
          backgroundColor: "#d7b162",
          padding: "5px 40px",
          fontSize: "20px",
          transition: "transform 0.2s linear",
          "&:hover": {
            transform: "scale(1.05)",
            backgroundColor: "#d7b162",
          },
        }}
      >
        Go for it
      </Button>

      {/* SELECT MODAL */}
      <Modal open={step === "select"} onClose={() => setStep("none")}>
        <Box sx={modalStyle}>
          <Typography variant="h6" mb={2} align="center">
            Choose Your Option
          </Typography>
          <Button
            fullWidth
            variant="outlined"
            onClick={handleSelfAssessment}
            sx={{
              color: "black",
              borderColor: "black",
              mb: 2,
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "scale(1.05)",
                borderColor: "black",
                backgroundColor: "transparent",
              },
            }}
          >
            Self assessment
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={() => setStep("professional")}
            sx={{
              color: "black",
              backgroundColor: "#d7b162",
              transition: "transform 0.2s ease",
              "&:hover": {
                transform: "scale(1.05)",
                backgroundColor: "#d7b162",
              },
            }}
          >
            In-person assessment
          </Button>
        </Box>
      </Modal>

      {/* PROFESSIONAL FORM */}
      <Modal
        open={step === "professional" || step === "success"}
        onClose={() => setStep("none")}
      >
        <Box sx={{ ...modalStyle }}>
          {step === "professional" ? (
            <Dialog open={open} maxWidth="md" fullWidth>
              <DialogContent sx={{ p: 0, height: "80vh" }}>
                <iframe
                  src="https://book.squareup.com/appointments/opkigbluwz8hzi/location/L2FQVK1M7BM11/services"
                  width="100%"
                  height="100%"
                  style={{ border: "none" }}
                />
              </DialogContent>
            </Dialog>
          ) : (
            // <>
            //   <Typography
            //     variant="h6"
            //     gutterBottom
            //     align="center"
            //     sx={{ mb: 5 }}
            //   >
            //     Professional Assessment
            //   </Typography>
            //   <form
            //     onSubmit={(e) => {
            //       e.preventDefault();
            //       // тут отправка формы
            //       setStep("success");
            //     }}
            //   >
            //     <TextField
            //       fullWidth
            //       name="name"
            //       label="First Name"
            //       required
            //       value={form.name}
            //       onChange={handleInputChange}
            //       sx={{ mb: 2 }}
            //     />
            //     <TextField
            //       fullWidth
            //       name="email"
            //       label="Email"
            //       required
            //       value={form.email}
            //       onChange={handleInputChange}
            //       sx={{ mb: 2 }}
            //     />
            //     <TextField
            //       fullWidth
            //       name="phone"
            //       label="Phone Number"
            //       required
            //       value={form.phone}
            //       onChange={handleInputChange}
            //       sx={{ mb: 2 }}
            //     />
            //     <TextField
            //       fullWidth
            //       name="zip"
            //       label="ZIP Code"
            //       required
            //       value={form.zip}
            //       onChange={handleInputChange}
            //       sx={{ mb: 2 }}
            //     />

            //     <Box
            //       sx={{
            //         display: "flex",
            //         justifyContent: "space-between",
            //         mt: 3,
            //       }}
            //     >
            //       <Button
            //         variant="outlined"
            //         onClick={() => setStep("select")}
            //         sx={{
            //           color: "#d7b162",
            //           borderColor: "#d7b162",
            //           "&:hover": {
            //             transform: "scale(1.05)",
            //             borderColor: "#d7b162",
            //             backgroundColor: "transparent",
            //           },
            //         }}
            //       >
            //         Back
            //       </Button>
            //       <Button
            //         type="submit"
            //         variant="contained"
            //         sx={{
            //           color: "black",
            //           backgroundColor: "#d7b162",
            //           "&:hover": {
            //             transform: "scale(1.05)",
            //             backgroundColor: "#d7b162",
            //           },
            //         }}
            //       >
            //         Submit
            //       </Button>
            //     </Box>
            //   </form>
            // </>
            <>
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
                onClick={() => setStep("none")}
              >
                Close
              </Button>
            </>
          )}
        </Box>
      </Modal>
    </div>
  );
}
