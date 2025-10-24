import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  Alert,
  CircularProgress,
  type DialogProps,
} from "@mui/material";
import { useTranslation } from "react-i18next";

interface AISuggestionModalProps extends DialogProps {
  suggestion: string;
  onAccept: (text: string) => void;
  onDiscard: (text: string) => void;
  loading?: boolean;
  error?: string | null;
}

export const AISuggestionModal: React.FC<AISuggestionModalProps> = ({
  open,
  onClose,
  suggestion,
  onAccept,
  onDiscard,
  loading = false,
  error = null,
}) => {
  const { t } = useTranslation();
  const [editedText, setEditedText] = useState(suggestion);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    setEditedText(suggestion);
    setIsEditing(false);
  }, [suggestion]);

  const handleAccept = () => {
    onAccept(editedText);
    onClose?.({}, "escapeKeyDown");
  };

  const handleDiscard = () => {
    onDiscard(editedText);
    onClose?.({}, "escapeKeyDown");
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedText(suggestion);
    onClose?.({}, "escapeKeyDown");
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="md"
      fullWidth
      aria-labelledby="ai-suggestion-modal-title"
      aria-describedby="ai-suggestion-modal-description"
      role="dialog"
      PaperProps={{
        sx: {
          minHeight: "400px",
        },
      }}
    >
      <DialogTitle id="ai-suggestion-modal-title">
        {t("ai.modal.title")}
      </DialogTitle>
      <DialogContent>
        {loading ? (
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            py={4}
            gap={2}
            role="status"
            aria-live="polite"
            aria-label={t("ai.modal.loading")}
          >
            <CircularProgress aria-hidden="true" />
            <Typography variant="body2" color="text.secondary">
              {t("ai.modal.loading")}
            </Typography>
          </Box>
        ) : error ? (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
            role="alert"
            aria-live="assertive"
          >
            {error}
          </Alert>
        ) : (
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              mb={2}
              id="ai-suggestion-modal-description"
            >
              {t("ai.modal.description")}
            </Typography>
            <TextField
              fullWidth
              multiline
              rows={10}
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              variant="outlined"
              placeholder={t("ai.modal.placeholder")}
              disabled={!isEditing}
              aria-label={t("ai.modal.placeholder")}
              aria-describedby="ai-suggestion-modal-description"
              aria-invalid={editedText.trim() === "" ? "true" : "false"}
              sx={{
                "& .MuiOutlinedInput-root": {
                  fontFamily: "monospace",
                },
                "& .MuiInputBase-input.Mui-disabled": {
                  WebkitTextFillColor: "unset",
                  color: "text.primary",
                },
              }}
            />
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button
          onClick={handleDiscard}
          color="error"
          variant="outlined"
          aria-label={t("ai.modal.discard")}
        >
          {t("ai.modal.discard")}
        </Button>
        <Box flex={1} />
        {!isEditing ? (
          <Button
            onClick={handleEdit}
            variant="outlined"
            color="primary"
            aria-label={t("ai.modal.edit")}
          >
            {t("ai.modal.edit")}
          </Button>
        ) : (
          <Button
            onClick={handleCancel}
            variant="outlined"
            aria-label={t("ai.modal.cancel")}
          >
            {t("ai.modal.cancel")}
          </Button>
        )}
        <Button
          onClick={handleAccept}
          variant="contained"
          disabled={loading || !editedText.trim()}
          aria-label={t("ai.modal.accept")}
          aria-describedby={loading ? "loading-status" : undefined}
        >
          {t("ai.modal.accept")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
