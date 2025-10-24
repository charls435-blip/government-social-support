import React from "react";
import {
  Stepper as MuiStepper,
  type StepperProps as MuiStepperProps,
} from "@mui/material";
import type { Step } from "./types";
import { StepItem } from "./StepItem";

interface StepperProps extends MuiStepperProps {
  steps: Step[];
  activeStep: number;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  activeStep = 0,
  ...props
}) => {
  return (
    <MuiStepper activeStep={activeStep} {...props}>
      {steps.map((step) => (
        <StepItem key={step.label} step={step} />
      ))}
    </MuiStepper>
  );
};
