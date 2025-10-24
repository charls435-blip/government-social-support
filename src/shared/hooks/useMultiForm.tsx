import { useCallback, useMemo, useState } from "react";
import type { Step } from "../ui/components";

export const useMultiForm = (steps: Step[]) => {
  const [activeStep, setActiveStep] = useState<number>(2);

  const handleNext = useCallback(() => {
    setActiveStep((prev) => prev + 1);
  }, []);

  const handlePrevious = useCallback(() => {
    setActiveStep((prev) => prev - 1);
  }, []);

  const hasNext = useMemo(() => {
    return activeStep < steps.length - 1;
  }, [activeStep, steps]);

  const hasPrevious = useMemo(() => {
    return activeStep > 0;
  }, [activeStep]);

  return {
    activeStep,
    setActiveStep,
    handleNext,
    handlePrevious,
    hasNext,
    hasPrevious,
  };
};
