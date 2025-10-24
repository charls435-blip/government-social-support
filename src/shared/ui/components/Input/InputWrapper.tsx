import { type FC } from "react";
import { Box, FormLabel, FormHelperText } from "@mui/material";
import { type InputWrapperProps } from "./types";

export const InputWrapper: FC<InputWrapperProps> = ({
  label,
  helperText,
  error = false,
  required = false,
  renderAiWritingButton,
  children,
}) => {
  return (
    <Box sx={{ mb: 2, width: "100%" }}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        pb={1}
      >
        {label && (
          <FormLabel
            required={required}
            error={error}
            sx={{
              display: "block",
              fontSize: "14px",
              fontWeight: 500,
              color: error ? "error.main" : "text.primary",
            }}
          >
            {label} {required && <span className="text-error">*</span>}
          </FormLabel>
        )}
        {renderAiWritingButton && renderAiWritingButton?.()}
      </Box>
      {children}
      {helperText && (
        <FormHelperText error={error} sx={{ mt: 0.5, mx: 0 }}>
          {helperText}
        </FormHelperText>
      )}
    </Box>
  );
};
