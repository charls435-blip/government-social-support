import React from "react";
import { Stepper, type Step } from "../Stepper";
import { Box, Typography } from "@mui/material";

interface MultiStepFormProps extends React.PropsWithChildren {
  steps: Step[];
  activeStep: number;
  onSubmit: (data: any) => void;
  renderStepNavigation: (activeStep: number) => React.ReactNode;
}

export const MultiStepForm: React.FC<MultiStepFormProps> = ({
  steps,
  activeStep,
  onSubmit,
  renderStepNavigation,
  children,
}) => {
  return (
    <Box
      component="form"
      noValidate
      autoComplete="off"
      onSubmit={onSubmit}
      sx={{
        width: "100%",
        maxWidth: 790,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        backgroundColor: "background.paper",
        borderRadius: "16px",
        boxShadow:
          "0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #E5E7EB",
        padding: { xs: 3, sm: 4, md: 5 },
        margin: "0 auto",
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          boxShadow:
            "0 20px 40px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1)",
          transform: "translateY(-2px)",
        },
      }}
    >
      <Stepper steps={steps} activeStep={activeStep} />
      <Box
        component="section"
        display="flex"
        flexDirection="column"
        gap={2}
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.8)",
          borderRadius: "12px",
          padding: 3,
          border: "1px solid rgba(212, 179, 104, 0.1)",
        }}
      >
        <Typography
          variant="h3"
          sx={{
            textAlign: "center",
            color: "primary.dark",
            fontWeight: 600,
            marginBottom: 2,
          }}
        >
          {steps[activeStep].label}
        </Typography>
        {children}
      </Box>
      {renderStepNavigation && renderStepNavigation(activeStep)}
    </Box>
  );
};

export default MultiStepForm;
