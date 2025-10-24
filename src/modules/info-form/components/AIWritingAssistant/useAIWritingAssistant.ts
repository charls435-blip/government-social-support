import { useState, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { generateTextSuggestion, isOpenAIConfigured } from "@/shared/services";

interface UseAIWritingAssistantProps {
  fieldName: string;
  onAccept: (text: string) => void;
  currentValue?: string;
}

export const useAIWritingAssistant = ({
  fieldName,
  onAccept,
  currentValue = "",
}: UseAIWritingAssistantProps) => {
  const { i18n, t } = useTranslation();
  const [modalOpen, setModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleOpenModal = useCallback(async () => {
    if (!isOpenAIConfigured()) {
      setError(t("ai.errors.notConfigured"));
      setModalOpen(true);
      return;
    }

    setModalOpen(true);
    setLoading(true);
    setError(null);
    setSuggestion("");

    try {
      const result = await generateTextSuggestion({
        fieldName,
        context: currentValue,
        language: i18n.language,
      });
      setSuggestion(result.text);
    } catch (err) {
      console.error("AI Writing Assistant Error:", err);

      if (err instanceof Error) {
        if (err.message === "Request timeout") {
          setError(t("ai.errors.timeout"));
        } else if (err.message.includes("API key")) {
          setError(t("ai.errors.notConfigured"));
        } else {
          setError(t("ai.errors.failed"));
        }
      } else {
        setError(t("ai.errors.failed"));
      }
    } finally {
      setLoading(false);
    }
  }, [fieldName, currentValue, i18n.language, t]);

  const handleCloseModal = useCallback(() => {
    setModalOpen(false);
    setError(null);
  }, []);

  const handleAccept = useCallback(
    (text: string) => {
      onAccept(text);
      handleCloseModal();
    },
    [onAccept, handleCloseModal]
  );

  const handleDiscard = useCallback(() => {
    handleCloseModal();
  }, [handleCloseModal]);

  return {
    modalOpen,
    loading,
    suggestion,
    error,
    handleOpenModal,
    handleCloseModal,
    handleAccept,
    handleDiscard,
  };
};
