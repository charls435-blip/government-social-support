import React from "react";
import {
  Step as MuiStep,
  StepLabel,
  type StepProps as MuiStepProps,
} from "@mui/material";
import { type Step } from "./types";

interface StepItemProps extends MuiStepProps {
  step: Step;
}

export const StepItem: React.FC<StepItemProps> = ({ step, ...props }) => {
  return (
    <MuiStep {...props}>
      <StepLabel>{step.label}</StepLabel>
    </MuiStep>
  );
};
