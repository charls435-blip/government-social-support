import * as React from "react";
import appPalette from "./palette";
import { createTheme } from "@mui/material/styles";

const baseFont =
  "'Inter', system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial";

declare module "@mui/material/styles" {
  interface TypographyVariants {
    small: React.CSSProperties;
    medium: React.CSSProperties;
    normal: React.CSSProperties;
    large: React.CSSProperties;
    error: React.CSSProperties;
  }
  interface TypographyVariantsOptions {
    small?: React.CSSProperties;
    medium?: React.CSSProperties;
    normal?: React.CSSProperties;
    large?: React.CSSProperties;
    error?: React.CSSProperties;
  }
}
declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    small: true;
    medium: true;
    normal: true;
    large: true;
    error: true;
  }
}

const baseTypography = {
  fontFamily: baseFont,
  small: { fontWeight: 500, fontSize: "14px", lineHeight: 1.3 },
  medium: { fontWeight: 400, fontSize: "14px", lineHeight: 1.3 },
  normal: { fontWeight: 600, fontSize: "14px", lineHeight: 1.3 },
  large: { fontWeight: 600, fontSize: "30px", lineHeight: 1.5 },
  error: { fontWeight: 400, fontSize: "14px", lineHeight: 1.3 },
};

const baseTheme = createTheme({
  palette: appPalette,
});

export const themeDefault = createTheme(baseTheme, {
  typography: {
    ...baseTypography,
    small: { ...baseTypography.small, color: baseTheme.palette.primary.main },
    medium: { ...baseTypography.medium, color: baseTheme.palette.primary.dark },
    normal: { ...baseTypography.normal, color: baseTheme.palette.primary.dark },
    large: { ...baseTypography.large, color: baseTheme.palette.primary.dark },
    error: { ...baseTypography.error, color: baseTheme.palette.error.main },
  },
});

export default themeDefault;
