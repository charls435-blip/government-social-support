import React from "react";
import type { InfoFormProps } from "../types";
import { DatePicker, RadioGroup, TextField } from "@/shared/ui/components";
import { Grid } from "@mui/material";
import { useTranslation } from "react-i18next";
import { Controller } from "react-hook-form";
import dayjs from "dayjs";

export type PersonalInformationFormProps = InfoFormProps;

export const PersonalInformationForm: React.FC<
  PersonalInformationFormProps
> = ({ control, errors }) => {
  const { t } = useTranslation();
  return (
    <Grid container rowSpacing={1} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="name"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.name.label")}
              placeholder={t("form.info.personalInformation.name.placeholder")}
              {...field}
              error={!!errors.name}
              helperText={errors.name?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="nationalId"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.nationalId.label")}
              placeholder={t(
                "form.info.personalInformation.nationalId.placeholder"
              )}
              {...field}
              error={!!errors.nationalId}
              helperText={errors.nationalId?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="dateOfBirth"
          control={control}
          render={({ field }) => (
            <DatePicker
              label={t("form.info.personalInformation.dateOfBirth.label")}
              value={field.value ? dayjs(field.value) : null}
              onChange={(value) => {
                field.onChange(value?.toISOString() ?? null);
              }}
              error={!!errors.dateOfBirth}
              helperText={errors.dateOfBirth?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <RadioGroup
              label={t("form.info.personalInformation.gender.label")}
              options={[
                {
                  value: "male",
                  label: t("form.info.personalInformation.gender.male"),
                },
                {
                  value: "female",
                  label: t("form.info.personalInformation.gender.female"),
                },
                {
                  value: "others",
                  label: t("form.info.personalInformation.gender.others"),
                },
              ]}
              value={field.value}
              onChange={field.onChange}
              error={!!errors.gender}
              helperText={errors.gender?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="address"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.address.label")}
              placeholder={t(
                "form.info.personalInformation.address.placeholder"
              )}
              {...field}
              error={!!errors.address}
              helperText={errors.address?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="city"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.city.label")}
              placeholder={t("form.info.personalInformation.city.placeholder")}
              {...field}
              error={!!errors.city}
              helperText={errors.city?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="state"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.state.label")}
              placeholder={t("form.info.personalInformation.state.placeholder")}
              {...field}
              error={!!errors.state}
              helperText={errors.state?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="country"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.country.label")}
              placeholder={t(
                "form.info.personalInformation.country.placeholder"
              )}
              {...field}
              error={!!errors.country}
              helperText={errors.country?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="phoneNumber"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.phoneNumber.label")}
              placeholder={t(
                "form.info.personalInformation.phoneNumber.placeholder"
              )}
              {...field}
              error={!!errors.phoneNumber}
              helperText={errors.phoneNumber?.message}
            />
          )}
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6 }}>
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              label={t("form.info.personalInformation.email.label")}
              placeholder={t("form.info.personalInformation.email.placeholder")}
              {...field}
              error={!!errors.email}
              helperText={errors.email?.message}
            />
          )}
        />
      </Grid>
    </Grid>
  );
};
