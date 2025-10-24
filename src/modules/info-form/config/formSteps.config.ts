import type { InfoFormSchema } from "../schema";
import {
  personalInformationFormSchema,
  familyFinancialInfoFormSchema,
  situationDescriptionFormSchema,
} from "../schema";
import {
  PersonalInformationForm,
  FamilyFinancialInfoForm,
  SituationDescriptionForm,
} from "../components";

export type FormStepId =
  | "personalInformation"
  | "familyFinancialInfo"
  | "situationDescription";

export interface FormStepConfig {
  id: FormStepId;
  titleKey: string;
  component: React.ComponentType<any>;
  schema: any;
  fields: Array<keyof InfoFormSchema>;
}

/**
 * t("form.info.personalInformation.title")
 * t("form.info.familyFinancialInfo.title")
 * t("form.info.situationDescription.title")
 */
export const FORM_STEPS_CONFIG: FormStepConfig[] = [
  {
    id: "personalInformation",
    titleKey: "form.info.personalInformation.title",
    component: PersonalInformationForm,
    schema: personalInformationFormSchema,
    fields: [
      "name",
      "nationalId",
      "dateOfBirth",
      "gender",
      "address",
      "city",
      "state",
      "country",
      "phoneNumber",
      "email",
    ],
  },
  {
    id: "familyFinancialInfo",
    titleKey: "form.info.familyFinancialInfo.title",
    component: FamilyFinancialInfoForm,
    schema: familyFinancialInfoFormSchema,
    fields: [
      "matiralStatus",
      "dependents",
      "employmentStatus",
      "monthlyIncome",
      "incomeSource",
      "housingStatus",
    ],
  },
  {
    id: "situationDescription",
    titleKey: "form.info.situationDescription.title",
    component: SituationDescriptionForm,
    schema: situationDescriptionFormSchema,
    fields: [
      "currentFinancialSituation",
      "employmentCircumstances",
      "applyingReason",
    ],
  },
];

export const getStepConfig = (stepIndex: number): FormStepConfig => {
  return FORM_STEPS_CONFIG[stepIndex];
};

export const getTotalSteps = (): number => {
  return FORM_STEPS_CONFIG.length;
};

export const getStepFields = (
  stepIndex: number
): Array<keyof InfoFormSchema> => {
  return FORM_STEPS_CONFIG[stepIndex].fields;
};
