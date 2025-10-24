import React, { useCallback, useMemo, useState } from "react";
import { type InfoFormSchema, infoFormSchema } from "./schema";
import { useForm, type UseFormReturn, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslation } from "react-i18next";
import { MultiStepForm, type Step } from "@/shared/ui/components";
import { useMultiForm, useMultiStepForm } from "@/shared/hooks";
import { Box, Button, CircularProgress, Snackbar } from "@mui/material";
import { FORM_STEPS_CONFIG, getStepConfig } from "./config";
import { INFO_FORM_INITIAL_VALUES } from "./constants";
import { useNavigate } from "react-router-dom";
import { submittedPageStorageUtils } from "@/shared/guards";
import {
  submitFormDataWithRetry,
  saveSubmissionToStorage,
} from "@/shared/services";

export const InfoForm: React.FC = () => {
  const { t } = useTranslation();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessSnackbar, setShowSuccessSnackbar] = useState(false);

  const steps = useMemo<Step[]>(
    () =>
      FORM_STEPS_CONFIG.map((stepConfig) => ({
        label: t(stepConfig.titleKey),
      })),
    [t]
  );

  const navigate = useNavigate();

  const { activeStep, handleNext, handlePrevious, hasNext, hasPrevious } =
    useMultiForm(steps);

  const form = useForm({
    resolver: zodResolver(infoFormSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: INFO_FORM_INITIAL_VALUES,
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  const { validateCurrentStep } = useMultiStepForm({
    form: form as unknown as UseFormReturn,
    activeStep,
  });

  const handleNextStep = useCallback(async () => {
    const isValid = await validateCurrentStep();
    if (isValid) {
      handleNext();
    }
  }, [validateCurrentStep, handleNext]);

  const onSubmit = useCallback(
    async (data: InfoFormSchema) => {
      setIsSubmitting(true);
      console.log("Submitting form data:", data);
      const submissionResponse = await submitFormDataWithRetry(data);
      submittedPageStorageUtils.save(data);
      saveSubmissionToStorage({
        formData: data,
        submissionResponse,
      });
      setShowSuccessSnackbar(true);
      setTimeout(() => {
        navigate("/submitted", { state: { data, submissionResponse } });
      }, 1000);
      setIsSubmitting(false);
    },
    [navigate]
  );

  const renderCurrentStep = useMemo(() => {
    const stepConfig = getStepConfig(activeStep);
    const StepComponent = stepConfig.component;

    return (
      <StepComponent register={register} control={control} errors={errors} />
    );
  }, [activeStep, register, control, errors]);

  const renderStepNavigation = useCallback(() => {
    return (
      <Box display="flex" justifyContent="flex-end" gap={2} mt={2}>
        <Box>
          {hasPrevious && (
            <Button
              onClick={handlePrevious}
              type="button"
              variant="outlined"
              size="large"
            >
              {t("form.info.navigation.previous")}
            </Button>
          )}
        </Box>
        <Box display="flex" justifyContent="flex-end" gap={1}>
          {hasNext ? (
            <Button
              onClick={handleNextStep}
              type="button"
              variant="contained"
              size="large"
            >
              {t("form.info.navigation.next")}
            </Button>
          ) : (
            <Button
              onClick={handleSubmit(onSubmit)}
              variant="contained"
              size="large"
              color="primary"
              disabled={isSubmitting}
              startIcon={
                isSubmitting ? <CircularProgress size={20} /> : undefined
              }
            >
              {isSubmitting
                ? "Submitting..."
                : t("form.info.navigation.submit")}
            </Button>
          )}
        </Box>
      </Box>
    );
  }, [
    hasNext,
    hasPrevious,
    handleNextStep,
    handlePrevious,
    handleSubmit,
    onSubmit,
    t,
  ]);

  return (
    <>
      <FormProvider {...form}>
        <MultiStepForm
          steps={steps}
          activeStep={activeStep}
          onSubmit={onSubmit}
          renderStepNavigation={renderStepNavigation}
        >
          {renderCurrentStep}
        </MultiStepForm>
      </FormProvider>
      <Snackbar
        open={showSuccessSnackbar}
        autoHideDuration={2000}
        onClose={() => setShowSuccessSnackbar(false)}
        message="Form submitted successfully!"
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      />
    </>
  );
};
