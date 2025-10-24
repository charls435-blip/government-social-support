import {
  Avatar,
  Box,
  MenuItem,
  Select,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useTranslation } from "react-i18next";

const languages = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    icon: "../../public/en.svg",
  },
  {
    code: "ar",
    name: "Arabic",
    nativeName: "العربية",
    icon: "../../public/uae.svg",
  },
];

export const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const handleLanguageChange = (event: SelectChangeEvent) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <Select
      value={i18n.language}
      onChange={handleLanguageChange}
      size="small"
      displayEmpty
      renderValue={(selected) => {
        const selectedLang = languages.find((lang) => lang.code === selected);
        return (
          <Box display="flex" alignItems="center" gap={1.5}>
            <Avatar
              src={selectedLang?.icon}
              variant="rounded"
              sx={{ width: 24, height: 24 }}
            />
            <Typography variant="body2" fontWeight={500}>
              {selectedLang?.nativeName}
            </Typography>
          </Box>
        );
      }}
      sx={{
        minWidth: 140,
        "& .MuiOutlinedInput-notchedOutline": {
          borderColor: "#E9EAEB",
        },
        "&:hover .MuiOutlinedInput-notchedOutline": {
          borderColor: "primary.main",
        },
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderColor: "primary.main",
        },
      }}
      MenuProps={{
        PaperProps: {
          sx: {
            mt: 1,
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
            "& .MuiMenuItem-root": {
              px: 2,
              py: 1.5,
            },
          },
        },
      }}
    >
      {languages.map((language) => (
        <MenuItem key={language.code} value={language.code}>
          <Box display="flex" alignItems="center" gap={2}>
            <Avatar
              src={language.icon}
              variant="rounded"
              sx={{ width: 28, height: 28 }}
            />
            <Box>
              <Typography variant="body2" fontWeight={500}>
                {language.nativeName}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {language.name}
              </Typography>
            </Box>
          </Box>
        </MenuItem>
      ))}
    </Select>
  );
};
