import { z } from "zod";

export const personalInformationFormSchema = z.object({
  name: z.string().min(1, "Required"),
  nationalId: z.string().min(1, "Required"),
  dateOfBirth: z.string().min(1, "Required"),
  gender: z.enum(["male", "female", "others"], {
    message: "Required",
  }),
  address: z.string().min(1, "Required"),
  city: z.string().min(1, "Required"),
  state: z.string().min(1, "Required"),
  country: z.string().min(1, "Required"),
  phoneNumber: z.string().min(1, "Required"),
  email: z.email("Invalid email").min(1, "Required"),
});

export const familyFinancialInfoFormSchema = z.object({
  matiralStatus: z
    .enum(["single", "married", "divorced", "widowed"])
    .optional(),
  dependents: z.number().min(0, "Cannot be negative").default(0),
  employmentStatus: z
    .enum([
      "employed",
      "unemployed",
      "self-employed",
      "retired",
      "student",
      "other",
    ])
    .optional(),
  monthlyIncome: z.number().min(0, "Cannot be negative").default(0),
  incomeSource: z.enum(["aed", "usd", "other"]).optional(),
  housingStatus: z
    .enum(["own", "rent", "live-with-family", "company-provided", "other"])
    .optional(),
});

export const situationDescriptionFormSchema = z.object({
  currentFinancialSituation: z.string().min(1, "Required"),
  employmentCircumstances: z.string().min(1, "Required"),
  applyingReason: z.string().min(1, "Required"),
});

export const infoFormSchema = z.object({
  ...personalInformationFormSchema.shape,
  ...familyFinancialInfoFormSchema.shape,
  ...situationDescriptionFormSchema.shape,
});

export type PersonalInformationFormSchema = z.infer<
  typeof personalInformationFormSchema
>;
export type FamilyFinancialInfoFormSchema = z.infer<
  typeof familyFinancialInfoFormSchema
>;
export type SituationDescriptionFormSchema = z.infer<
  typeof situationDescriptionFormSchema
>;

export type InfoFormSchema = z.infer<typeof infoFormSchema>;
