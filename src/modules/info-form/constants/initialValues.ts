import type { InfoFormSchema } from "../schema";

export const INFO_FORM_INITIAL_VALUES: InfoFormSchema = {
  name: "",
  nationalId: "",
  dateOfBirth: "",
  gender: "",
  address: "",
  city: "",
  state: "",
  country: "",
  phoneNumber: "",
  email: "",

  matiralStatus: undefined,
  dependents: 0,
  employmentStatus: undefined,
  monthlyIncome: 0,
  incomeSource: undefined,
  housingStatus: undefined,

  currentFinancialSituation: "",
  employmentCircumstances: "",
  applyingReason: "",
};

export const DEFAULT_FIELD_VALUES = {
  cities: [
    "Abu Dhabi",
    "Dubai",
    "Sharjah",
    "Ajman",
    "Ras Al Khaimah",
    "Fujairah",
    "Umm Al Quwain",
  ],

  states: [
    "Abu Dhabi",
    "Dubai",
    "Sharjah",
    "Ajman",
    "Ras Al Khaimah",
    "Fujairah",
    "Umm Al Quwain",
  ],

  country: "United Arab Emirates",

  phonePrefixes: [
    "+971",
    "+971 50",
    "+971 52",
    "+971 54",
    "+971 55",
    "+971 56",
    "+971 58",
  ],

  incomeSources: [
    { value: "aed", label: "AED" },
    { value: "usd", label: "USD" },
    { value: "other", label: "Other" },
  ],

  housingOptions: [
    { value: "own", label: "Own Property" },
    { value: "rent", label: "Renting" },
    { value: "live-with-family", label: "Living with Family" },
    { value: "company-provided", label: "Company Provided" },
    { value: "other", label: "Other" },
  ],

  employmentOptions: [
    { value: "employed", label: "Employed" },
    { value: "unemployed", label: "Unemployed" },
    { value: "self-employed", label: "Self-Employed" },
    { value: "retired", label: "Retired" },
    { value: "student", label: "Student" },
    { value: "other", label: "Other" },
  ],

  maritalOptions: [
    { value: "single", label: "Single" },
    { value: "married", label: "Married" },
    { value: "divorced", label: "Divorced" },
    { value: "widowed", label: "Widowed" },
  ],

  genderOptions: [
    { value: "male", label: "Male" },
    { value: "female", label: "Female" },
    { value: "others", label: "Other" },
  ],
};

export const SAMPLE_FORM_DATA: InfoFormSchema = {
  name: "Ahmed Al Mansouri",
  nationalId: "784-1985-1234567-8",
  dateOfBirth: "1985-03-15",
  gender: "male",
  address: "Villa 123, Al Reem Island",
  city: "Abu Dhabi",
  state: "Abu Dhabi",
  country: "United Arab Emirates",
  phoneNumber: "+971 50 123 4567",
  email: "ahmed.almansouri@email.com",

  matiralStatus: "married",
  dependents: 3,
  employmentStatus: "employed",
  monthlyIncome: 15000,
  incomeSource: "aed",
  housingStatus: "own",

  currentFinancialSituation:
    "I am currently facing financial difficulties due to unexpected medical expenses for my family. My monthly income covers basic necessities but leaves little room for emergency situations.",
  employmentCircumstances:
    "I work as a Senior Engineer at a local construction company. My position is stable, but recent company restructuring has affected our benefits package.",
  applyingReason:
    "I am applying for social support to help cover my children's education expenses and provide better healthcare for my family during this challenging period.",
};

export default INFO_FORM_INITIAL_VALUES;
