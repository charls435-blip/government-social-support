import type { FieldErrors, Control } from "react-hook-form";
import type { InfoFormSchema } from "./schema";

export interface InfoFormProps {
  control: Control<InfoFormSchema>;
  errors: FieldErrors<InfoFormSchema>;
}

export interface InfoFormStep {
  title: string;
  component: React.ReactNode;
}
