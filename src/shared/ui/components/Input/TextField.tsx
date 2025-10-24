import { type FC } from "react";
import { TextField as MuiTextField } from "@mui/material";
import { type TextFieldInputProps } from "./types";
import { InputWrapper } from "./InputWrapper";

export const TextField: FC<TextFieldInputProps> = ({
  label,
  helperText,
  error = false,
  required = false,
  fullWidth = true,
  disabled = false,
  renderAiWritingButton,
  ...props
}) => {
  return (
    <InputWrapper
      label={label}
      helperText={helperText}
      error={error}
      required={required}
      renderAiWritingButton={renderAiWritingButton}
    >
      <MuiTextField
        error={error}
        required={required}
        fullWidth={fullWidth}
        disabled={disabled}
        size="small"
        {...props}
      />
    </InputWrapper>
  );
};
