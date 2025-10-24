import { type ReactNode } from "react";
import {
  type TextFieldProps,
  type SelectProps,
  type RadioGroupProps,
} from "@mui/material";
import { type DatePickerProps } from "@mui/x-date-pickers";

export interface BaseInputProps {
  label?: string;
  helperText?: string;
  error?: boolean;
  required?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  renderAiWritingButton?: () => React.ReactNode;
}

export interface InputWrapperProps extends BaseInputProps {
  children: ReactNode;
}

export interface TextFieldInputProps
  extends Omit<TextFieldProps, "label" | "error" | "helperText">,
    BaseInputProps {}

export type DatePickerInputProps = Omit<
  DatePickerProps,
  "label" | "error" | "helperText" | "required" | "disabled"
> &
  BaseInputProps;

export interface SelectInputProps
  extends Omit<
      SelectProps,
      "label" | "error" | "helperText" | "required" | "disabled" | "fullWidth"
    >,
    BaseInputProps {
  options: Array<{ value: string | number; label: string }>;
  placeholder?: string;
}

export interface RadioGroupInputProps
  extends Omit<RadioGroupProps, "error" | "required" | "disabled">,
    BaseInputProps {
  options: Array<{ value: string | number; label: string }>;
}
