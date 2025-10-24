import { type FC } from "react";
import { DatePicker as MuiDatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { type DatePickerInputProps } from "./types";
import { InputWrapper } from "./InputWrapper";

export const DatePicker: FC<DatePickerInputProps> = ({
  label,
  helperText,
  error = false,
  required = false,
  disabled = false,
  ...props
}) => {
  return (
    <InputWrapper
      label={label}
      helperText={helperText}
      error={error}
      required={required}
    >
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <MuiDatePicker
          disabled={disabled}
          slotProps={{
            textField: {
              size: "small",
              fullWidth: true,
              error: error,
            },
          }}
          {...props}
        />
      </LocalizationProvider>
    </InputWrapper>
  );
};
