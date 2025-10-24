import { type ReactNode, useMemo } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { useRTL } from "@/shared/hooks";
import { appTheme } from "@/shared/ui/themes";

interface RTLProviderProps {
  children: ReactNode;
}

export const RTLProvider = ({ children }: RTLProviderProps) => {
  const { isRTL } = useRTL();

  const theme = useMemo(
    () => createTheme({ ...appTheme, direction: isRTL ? "rtl" : "ltr" }),
    [isRTL]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
