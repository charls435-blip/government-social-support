import { createTheme } from "@mui/material/styles";
import { appPalette } from "./palette";
import { typographyConfig, customTypographyVariants } from "./typography";
import { componentOverrides } from "./components";

const baseTheme = createTheme({
  palette: appPalette,
  typography: typographyConfig,
  components: componentOverrides,
});

declare module "@mui/material/styles" {
  interface TypographyVariants {
    display: React.CSSProperties;
    large: React.CSSProperties;
    small: React.CSSProperties;
    error: React.CSSProperties;
    success: React.CSSProperties;
  }

  interface TypographyVariantsOptions {
    display?: React.CSSProperties;
    large?: React.CSSProperties;
    small?: React.CSSProperties;
    error?: React.CSSProperties;
    success?: React.CSSProperties;
  }
}

declare module "@mui/material/Typography" {
  interface TypographyPropsVariantOverrides {
    display: true;
    large: true;
    small: true;
    error: true;
    success: true;
  }
}

export const appTheme = createTheme(baseTheme, {
  typography: {
    ...baseTheme.typography,
    ...customTypographyVariants,
  },
  components: {
    ...baseTheme.components,
    ...componentOverrides,
  },
  spacing: 8,
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  shadows: [
    "none",
    "0 1px 3px rgba(0, 0, 0, 0.1)",
    "0 4px 6px rgba(0, 0, 0, 0.1)",
    "0 10px 15px rgba(0, 0, 0, 0.1)",
    "0 20px 25px rgba(0, 0, 0, 0.1)",
    "0 25px 50px rgba(0, 0, 0, 0.25)",
    ...Array(19).fill("0 25px 50px rgba(0, 0, 0, 0.25)"),
  ],
  shape: {
    borderRadius: 8,
  },
});

export default appTheme;
