import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { useEffect, useState } from "react";

// const agreementText = `By accessing and using BeSportSmart ("the Website"), you agree to the following terms:\n
// The BeSportSmart is designed to assist users in optimizing sport selection for informational and educational purposes only. Users are responsible to consult with a healthcare professional before starting any physical testing or training.  It is the user's responsibility to ensure that they are physically capable of participating in sport testing and any activities based on the BeSportSmart’s recommendations. If you have any known medical conditions, injuries, or other concerns, you must seek advice from a medical professional before proceeding.\n
// By using the Website, you acknowledge and accept that participation in physical assessments and sporting activities involves inherent risks, including but not limited to physical injury, aggravation of existing conditions, or other health risks.  You voluntarily assume all risks and agree that BeSportSmart and its officers, employees, and affiliates shall not be held responsible or liable for any damages, injuries, or losses resulting from the use of the Website or participation in any recommended activities.  This includes, but is not limited to, direct, indirect, incidental, or consequential damages, personal injury, health problems, or loss of data, even if BeSportSmart has been advised of the possibility of such damages.  BeSportSmart recommends stretching and warming up before each test, but safety and health are your responsibility.\n
// The Website provides evaluations and recommendations based on user-provided input and algorithmic models. While BeSportSmart strives for accuracy, no guarantee is made regarding the accuracy, completeness, applicability, effectiveness of any testing results, recommendations, or potential outcomes. Athletic performance and fitness outcomes can vary significantly based on individual factors, outside of the Website’s control, including but not limited to genetics, training habits, quality of coaching, nutrition, and lifestyle. The Website is provided "as is" and "as available" without warranties of any kind, whether expressed or implied.\n
// BeSportSmart reserves the right to modify, update, or discontinue the use of the Website or any part thereof at any time without notice.\n
// <strong>By using the Website, you acknowledge that you have read, understood, and agreed to the terms of this User Agreement, Disclaimer, and Limitation of Liability.</strong>
// `;

export const UserAgreementDialog = () => {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setOpen(true);
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Dialog open={open} onClose={() => {}} maxWidth="md" fullWidth>
      <DialogTitle>
        User Agreement, Disclaimer, and Limitation of Liability
      </DialogTitle>
      <DialogContent dividers>
        <Typography
          variant="body2"
          sx={{ whiteSpace: "pre-line", mb: 2 }}
          // dangerouslySetInnerHTML={{ __html: agreementText }}
        >
          <p style={{ marginBottom: "8px" }}>
            By accessing and using BeSportSmart ("the Website"), you agree to
            the following terms:
          </p>
          <p style={{ marginBottom: "8px" }}>
            The BeSportSmart is designed to assist users in optimizing sport
            selection for informational and educational purposes only. Users are
            responsible to consult with a healthcare professional before
            starting any physical testing or training. It is the user's
            responsibility to ensure that they are physically capable of
            participating in sport testing and any activities based on the
            BeSportSmart’s recommendations. If you have any known medical
            conditions, injuries, or other concerns, you must seek advice from a
            medical professional before proceeding.
          </p>
          <p style={{ marginBottom: "8px" }}>
            By using the Website, you acknowledge and accept that participation
            in physical assessments and sporting activities involves inherent
            risks, including but not limited to physical injury, aggravation of
            existing conditions, or other health risks. You voluntarily assume
            all risks and agree that BeSportSmart and its officers, employees,
            and affiliates shall not be held responsible or liable for any
            damages, injuries, or losses resulting from the use of the Website
            or participation in any recommended activities. This includes, but
            is not limited to, direct, indirect, incidental, or consequential
            damages, personal injury, health problems, or loss of data, even if
            BeSportSmart has been advised of the possibility of such damages.
            BeSportSmart recommends stretching and warming up before each test,
            but safety and health are your responsibility.
          </p>
          <p style={{ marginBottom: "8px" }}>
            The Website provides evaluations and recommendations based on
            user-provided input and algorithmic models. While BeSportSmart
            strives for accuracy, no guarantee is made regarding the accuracy,
            completeness, applicability, effectiveness of any testing results,
            recommendations, or potential outcomes. Athletic performance and
            fitness outcomes can vary significantly based on individual factors,
            outside of the Website’s control, including but not limited to
            genetics, training habits, quality of coaching, nutrition, and
            lifestyle. The Website is provided "as is" and "as available"
            without warranties of any kind, whether expressed or implied.
          </p>
          <p style={{ marginBottom: "8px" }}>
            BeSportSmart reserves the right to modify, update, or discontinue
            the use of the Website or any part thereof at any time without
            notice.
          </p>
          <strong>
            By using the Website, you acknowledge that you have read,
            understood, and agreed to the terms of this User Agreement,
            Disclaimer, and Limitation of Liability.
          </strong>
        </Typography>
        <FormControlLabel
          control={
            <Checkbox
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
            />
          }
          label="I have read and agree to the terms above"
        />
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleClose}
          variant="contained"
          disabled={!checked}
          disableElevation
          disableRipple
          sx={{
            color: "black",
            backgroundColor: "#d7b162",
            padding: "5px 20px",
            fontSize: "14px",
            transition: "transform 0.2s linear",
            "&:hover": {
              transform: "scale(1.05)",
              backgroundColor: "#d7b162",
            },
            "&.Mui-disabled": {
              backgroundColor: "#e0e0e0",
              color: "#9e9e9e",
              transform: "none",
              cursor: "not-allowed",
            },
          }}
        >
          I Agree
        </Button>
      </DialogActions>
    </Dialog>
  );
};
