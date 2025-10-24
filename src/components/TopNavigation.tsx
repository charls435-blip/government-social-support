import Logo from "../../public/logo.svg";
import { Avatar, Box, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "./LanguageSwitcher";

export default function TopNavigation() {
  const { t } = useTranslation();

  return (
    <Box
      component="header"
      py="30px"
      px="36px"
      display="flex"
      alignItems="center"
      flexDirection="row"
      border="1px solid #E9EAEB"
      justifyContent="space-between"
      sx={{
        backgroundColor: "background.paper",
        flexShrink: 0,
      }}
    >
      <Box gap="12px" display="flex" alignItems="center" flexDirection="row">
        <Avatar
          src={Logo}
          alt="UEA Logo"
          variant="square"
          sx={{ width: 32, height: 40 }}
        />
        <Typography width="50%" variant="subtitle1">
          {t("app.title")}
        </Typography>
      </Box>
      <LanguageSwitcher />
    </Box>
  );
}
