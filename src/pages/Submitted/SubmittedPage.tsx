import { Box, Button, Typography } from "@mui/material";
import { useCallback } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { submittedPageStorageUtils } from "@/shared/guards";

export const SubmittedPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const handleGoBack = useCallback(() => {
    submittedPageStorageUtils.clear();
    navigate("/");
  }, [navigate]);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: 790,
        margin: "0 auto",
        backgroundColor: "background.paper",
        borderRadius: "16px",
        boxShadow:
          "0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)",
        border: "1px solid #E5E7EB",
        padding: { xs: 3, sm: 4, md: 5 },
        transition: "all 0.3s ease-in-out",
        "&:hover": {
          boxShadow:
            "0 20px 40px rgba(0, 0, 0, 0.15), 0 8px 16px rgba(0, 0, 0, 0.1)",
          transform: "translateY(-2px)",
        },
      }}
    >
      <Box
        component="section"
        display="flex"
        flexDirection="column"
        gap={3}
        alignItems="center"
        textAlign="center"
        sx={{
          padding: 4,
        }}
      >
        <Typography
          variant="h3"
          component="h1"
          sx={{
            color: "primary.dark",
            fontWeight: 600,
            marginBottom: 2,
          }}
        >
          {t("pages.submitted.title")}
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            maxWidth: 500,
            lineHeight: 1.6,
          }}
        >
          {t("pages.submitted.description")}
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={handleGoBack}
          size="large"
          sx={{
            width: 200,
            maxWidth: "100%",
            marginTop: 2,
          }}
        >
          {t("pages.submitted.redirectButton")}
        </Button>
      </Box>
    </Box>
  );
};
