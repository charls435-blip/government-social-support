import React from "react";
import {
  RadioGroup as MuiRadioGroup,
  FormControlLabel,
  Radio,
  FormControl,
} from "@mui/material";
import { type RadioGroupInputProps } from "./types";
import { InputWrapper } from "./InputWrapper";

export const RadioGroup: React.FC<RadioGroupInputProps> = ({
  label,
  helperText,
  error = false,
  required = false,
  disabled = false,
  options,
  ...props
}) => {
  return (
    <InputWrapper
      label={label}
      helperText={helperText}
      error={error}
      required={required}
    >
      <FormControl component="fieldset" error={error} disabled={disabled}>
        <MuiRadioGroup row {...props}>
          {options.map((option) => (
            <FormControlLabel
              key={option.value}
              value={option.value}
              control={<Radio size="small" />}
              label={option.label}
            />
          ))}
        </MuiRadioGroup>
      </FormControl>
    </InputWrapper>
  );
};
