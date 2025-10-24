import React from "react";
import { Button, CircularProgress } from "@mui/material";
import { useTranslation } from "react-i18next";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";

interface AIWritingButtonProps {
  onClick: () => void;
  loading?: boolean;
  disabled?: boolean;
}

export const AIWritingButton: React.FC<AIWritingButtonProps> = ({
  onClick,
  loading = false,
  disabled = false,
}) => {
  const { t } = useTranslation();

  return (
    <Button
      variant="outlined"
      size="small"
      onClick={onClick}
      disabled={disabled || loading}
      startIcon={loading ? <CircularProgress size={16} /> : <AutoFixHighIcon />}
      sx={{
        textTransform: "none",
        borderColor: "primary.main",
        color: "primary.main",
        "&:hover": {
          borderColor: "primary.dark",
          backgroundColor: "primary.light",
        },
      }}
    >
      {loading ? t("ai.generating") : t("ai.helpMeWrite")}
    </Button>
  );
};
