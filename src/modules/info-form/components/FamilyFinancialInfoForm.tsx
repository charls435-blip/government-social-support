import React, { useCallback, useMemo } from "react";
import type { InfoFormProps } from "../types";
import { Select, TextField } from "@/shared/ui/components";
import { useTranslation } from "react-i18next";
import { Grid, InputAdornment } from "@mui/material";
import { Controller } from "react-hook-form";

export type FamilyFinancialInfoFormProps = InfoFormProps;

export const FamilyFinancialInfoForm: React.FC<
  FamilyFinancialInfoFormProps
> = ({ control, errors }) => {
  const { t } = useTranslation();

  const handleNumberChange = useCallback(
    (fieldOnChange: (value: number) => void) =>
      (event: React.ChangeEvent<HTMLInputElement>) => {
        fieldOnChange(Number(event.target.value));
      },
    []
  );

  const maritalStatusOptions = useMemo(
    () => [
      {
        value: "single",
        label: t("form.info.familyFinancialInfo.matiralStatus.single"),
      },
      {
        value: "married",
        label: t("form.info.familyFinancialInfo.matiralStatus.married"),
      },
      {
        value: "divorced",
        label: t("form.info.familyFinancialInfo.matiralStatus.divorced"),
      },
      {
        value: "widowed",
        label: t("form.info.familyFinancialInfo.matiralStatus.widowed"),
      },
    ],
    [t]
  );

  const employmentStatusOptions = useMemo(
    () => [
      {
        value: "employed",
        label: t("form.info.familyFinancialInfo.employmentStatus.employed"),
      },
      {
        value: "unemployed",
        label: t("form.info.familyFinancialInfo.employmentStatus.unemployed"),
      },
      {
        value: "self-employed",
        label: t(
          "form.info.familyFinancialInfo.employmentStatus.self-employed"
        ),
      },
      {
        value: "retired",
        label: t("form.info.familyFinancialInfo.employmentStatus.retired"),
      },
      {
        value: "student",
        label: t("form.info.familyFinancialInfo.employmentStatus.student"),
      },
      {
        value: "other",
        label: t("form.info.familyFinancialInfo.employmentStatus.other"),
      },
    ],
    [t]
  );

  const incomeSourceOptions = useMemo(
    () => [
      {
        value: "aed",
        label: t("form.info.familyFinancialInfo.incomeSource.aed"),
      },
      {
        value: "usd",
        label: t("form.info.familyFinancialInfo.incomeSource.usd"),
      },
      {
        value: "other",
        label: t("form.info.familyFinancialInfo.incomeSource.other"),
      },
    ],
    [t]
  );

  const housingStatusOptions = useMemo(
    () => [
      {
        value: "own",
        label: t("form.info.familyFinancialInfo.housingStatus.own"),
      },
      {
        value: "rent",
        label: t("form.info.familyFinancialInfo.housingStatus.rent"),
      },
      {
        value: "live-with-family",
        label: t(
          "form.info.familyFinancialInfo.housingStatus.live-with-family"
        ),
      },
      {
        value: "company-provided",
        label: t(
          "form.info.familyFinancialInfo.housingStatus.company-provided"
        ),
      },
      {
        value: "other",
        label: t("form.info.familyFinancialInfo.housingStatus.other"),
      },
    ],
    [t]
  );

  const incomeSourceSelectStyles = useMemo(
    () => ({
      minWidth: 100,
      "& .MuiOutlinedInput-notchedOutline": {
        border: "none",
      },
      "&:hover .MuiOutlinedInput-notchedOutline": {
        border: "none",
      },
      "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
        border: "none",
      },
    }),
    []
  );

  return (
    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="matiralStatus"
          control={control}
          render={({ field }) => (
            <Select
              label={t("form.info.familyFinancialInfo.matiralStatus.label")}
              placeholder={t(
                "form.info.familyFinancialInfo.matiralStatus.placeholder"
              )}
              value={field.value}
              onChange={field.onChange}
              error={!!errors.matiralStatus}
              helperText={errors.matiralStatus?.message}
              options={maritalStatusOptions}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="dependents"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.familyFinancialInfo.dependents.label")}
              placeholder={t(
                "form.info.familyFinancialInfo.dependents.placeholder"
              )}
              type="number"
              {...field}
              onChange={handleNumberChange(field.onChange)}
              error={!!errors.dependents}
              helperText={errors.dependents?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="employmentStatus"
          control={control}
          render={({ field }) => (
            <Select
              label={t("form.info.familyFinancialInfo.employmentStatus.label")}
              placeholder={t(
                "form.info.familyFinancialInfo.employmentStatus.placeholder"
              )}
              {...field}
              error={!!errors.employmentStatus}
              helperText={errors.employmentStatus?.message}
              options={employmentStatusOptions}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="monthlyIncome"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.familyFinancialInfo.monthlyIncome.label")}
              placeholder={t(
                "form.info.familyFinancialInfo.monthlyIncome.placeholder"
              )}
              type="number"
              {...field}
              onChange={handleNumberChange(field.onChange)}
              error={!!errors.monthlyIncome}
              helperText={errors.monthlyIncome?.message}
              slotProps={{
                input: {
                  endAdornment: (
                    <Controller
                      name="incomeSource"
                      control={control}
                      render={({ field }) => (
                        <InputAdornment position="end">
                          <Select
                            placeholder={t(
                              "form.info.familyFinancialInfo.incomeSource.placeholder"
                            )}
                            options={incomeSourceOptions}
                            value={field.value}
                            onChange={field.onChange}
                            error={!!errors.incomeSource}
                            size="small"
                            sx={incomeSourceSelectStyles}
                          />
                        </InputAdornment>
                      )}
                    />
                  ),
                },
              }}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="housingStatus"
          control={control}
          render={({ field }) => (
            <Select
              label={t("form.info.familyFinancialInfo.housingStatus.label")}
              placeholder={t(
                "form.info.familyFinancialInfo.housingStatus.placeholder"
              )}
              {...field}
              error={!!errors.housingStatus}
              helperText={errors.housingStatus?.message}
              options={housingStatusOptions}
            />
          )}
        />
      </Grid>
    </Grid>
  );
};
