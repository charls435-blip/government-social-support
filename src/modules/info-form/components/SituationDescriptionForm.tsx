import React from "react";
import type { InfoFormProps } from "../types";
import { TextField } from "@/shared/ui/components";
import { Grid, Box } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useFormContext } from "react-hook-form";
import {
  AIWritingButton,
  AISuggestionModal,
  useAIWritingAssistant,
} from "./AIWritingAssistant";

export type SituationDescriptionFormProps = InfoFormProps;

const AITextField: React.FC<{
  name:
    | "currentFinancialSituation"
    | "employmentCircumstances"
    | "applyingReason";
  label: string;
  placeholder: string;
  error?: boolean;
  helperText?: string;
}> = ({ name, label, placeholder, error, helperText }) => {
  const { register, setValue, watch, formState } = useFormContext();
  const currentValue = watch(name);
  const fieldError = formState.errors[name];

  const {
    modalOpen,
    loading,
    suggestion,
    error: aiError,
    handleOpenModal,
    handleCloseModal,
    handleAccept,
    handleDiscard,
  } = useAIWritingAssistant({
    fieldName: name,
    onAccept: (text) => setValue(name, text, { shouldValidate: true }),
    currentValue,
  });

  return (
    <>
      <Box display="flex" flexDirection="column" gap={1}>
        <TextField
          label={label}
          placeholder={placeholder}
          {...register(name)}
          error={!!fieldError || error}
          helperText={fieldError?.message?.toString() || helperText}
          multiline
          rows={6}
          renderAiWritingButton={() => (
            <AIWritingButton onClick={handleOpenModal} loading={loading} />
          )}
        />
      </Box>

      <AISuggestionModal
        open={modalOpen}
        onClose={handleCloseModal}
        suggestion={suggestion}
        onAccept={handleAccept}
        onDiscard={handleDiscard}
        loading={loading}
        error={aiError}
      />
    </>
  );
};

export const SituationDescriptionForm: React.FC<
  SituationDescriptionFormProps
> = ({ errors }) => {
  const { t } = useTranslation();

  return (
    <Grid container rowSpacing={3} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
      <Grid size={12}>
        <AITextField
          name="currentFinancialSituation"
          label={t(
            "form.info.situationDescription.currentFinancialSituation.label"
          )}
          placeholder={t(
            "form.info.situationDescription.currentFinancialSituation.placeholder"
          )}
          error={!!errors.currentFinancialSituation}
          helperText={errors.currentFinancialSituation?.message}
        />
      </Grid>
      <Grid size={12}>
        <AITextField
          name="employmentCircumstances"
          label={t(
            "form.info.situationDescription.employmentCircumstances.label"
          )}
          placeholder={t(
            "form.info.situationDescription.employmentCircumstances.placeholder"
          )}
          error={!!errors.employmentCircumstances}
          helperText={errors.employmentCircumstances?.message}
        />
      </Grid>
      <Grid size={12}>
        <AITextField
          name="applyingReason"
          label={t("form.info.situationDescription.applyingReason.label")}
          placeholder={t(
            "form.info.situationDescription.applyingReason.placeholder"
          )}
          error={!!errors.applyingReason}
          helperText={errors.applyingReason?.message}
        />
      </Grid>
    </Grid>
  );
};
