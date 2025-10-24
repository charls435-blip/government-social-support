import { useCallback } from "react";
import type { UseFormReturn } from "react-hook-form";
import { getStepFields, type InfoFormSchema } from "@/modules/info-form";

interface UseMultiStepFormProps {
  form: UseFormReturn;
  activeStep: number;
  onStepComplete?: (step: number, data: Partial<InfoFormSchema>) => void;
}

export const useMultiStepForm = ({
  form,
  activeStep,
  onStepComplete,
}: UseMultiStepFormProps) => {
  const { trigger, getValues, setFocus } = form;

  const validateCurrentStep = useCallback(async (): Promise<boolean> => {
    const fieldsToValidate = getStepFields(activeStep);
    const isValid = await trigger(fieldsToValidate, { shouldFocus: true });
    if (!isValid) {
      const errors = form.formState.errors;
      const firstInvalidField = fieldsToValidate.find((field) => errors[field]);

      if (firstInvalidField) {
        setFocus(firstInvalidField as any);
      }
      return false;
    }
    if (onStepComplete) {
      const currentStepData = getValues(fieldsToValidate as any);
      onStepComplete(activeStep, currentStepData);
    }
    return true;
  }, [activeStep, trigger, getValues, setFocus, onStepComplete]);

  const isStepValid = useCallback(async (): Promise<boolean> => {
    const fieldsToValidate = getStepFields(activeStep);
    return await trigger(fieldsToValidate);
  }, [activeStep, trigger]);

  return {
    validateCurrentStep,
    isStepValid,
  };
};
