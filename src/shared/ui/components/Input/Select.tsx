import { type FC } from "react";
import {
  Select as MuiSelect,
  MenuItem,
  FormControl,
  OutlinedInput,
} from "@mui/material";
import { type SelectInputProps } from "./types";
import { InputWrapper } from "./InputWrapper";

export const Select: FC<SelectInputProps> = ({
  label,
  helperText,
  error = false,
  required = false,
  fullWidth = true,
  disabled = false,
  options,
  placeholder,
  ...props
}) => {
  return (
    <InputWrapper
      label={label}
      helperText={helperText}
      error={error}
      required={required}
    >
      <FormControl fullWidth={fullWidth} size="small" error={error}>
        <MuiSelect
          error={error}
          required={required}
          disabled={disabled}
          displayEmpty
          input={<OutlinedInput />}
          {...props}
        >
          {placeholder && (
            <MenuItem value="" disabled>
              {placeholder}
            </MenuItem>
          )}
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </MuiSelect>
      </FormControl>
    </InputWrapper>
  );
};
