interface GenerateTextParams {
  fieldName: string;
  context?: string;
  language?: string;
}

interface GenerateTextResponse {
  text: string;
}

const getPrompts = (language: string): Record<string, string> => {
  return {
    currentFinancialSituation: `Write a clear and concise description of a person's current financial situation for a government social support application. The description should be professional, honest, and include relevant details about income, expenses, and financial challenges. Write in ${
      language === "ar" ? "Arabic" : "English"
    }.`,
    employmentCircumstances: `Write a detailed description of employment circumstances for a government social support application. Include current employment status, job history, reasons for unemployment if applicable, and any barriers to employment. Write in ${
      language === "ar" ? "Arabic" : "English"
    }.`,
    applyingReason: `Write a compelling reason for applying for government social support. Explain the need for assistance, specific circumstances requiring support, and how the support will help. Be specific and sincere. Write in ${
      language === "ar" ? "Arabic" : "English"
    }.`,
  };
};

export const generateTextSuggestion = async ({
  fieldName,
  context = "",
  language = "en",
}: GenerateTextParams): Promise<GenerateTextResponse> => {
  try {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    const apiUrl = import.meta.env.VITE_OPENAI_API_URL;
    const apiModel = import.meta.env.VITE_OPENAI_MODEL;

    if (!apiKey || !apiUrl || !apiModel) {
      throw new Error("OpenAI API key not configured");
    }

    const prompts = getPrompts(language);
    const prompt = prompts[fieldName] || prompts.applyingReason;
    const fullPrompt = context
      ? `${prompt}\n\nBuild upon this existing text: "${context}"`
      : prompt;

    const response = await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: apiModel,
        messages: [
          {
            role: "system",
            content:
              "You are a helpful assistant that helps people write professional and clear descriptions for government support applications. Be empathetic, professional, and concise.",
          },
          {
            role: "user",
            content: fullPrompt,
          },
        ],
        max_tokens: 1000,
        temperature: 0.7,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        errorData.error?.message || `API request failed: ${response.status}`
      );
    }

    const data = await response.json();
    const generatedText = data.choices?.[0]?.message?.content?.trim();
    return { text: generatedText };
  } catch (error) {
    console.error("OpenAI API Error:", error);
    if (error instanceof Error) {
      throw new Error(error.message);
    }
    throw new Error("Failed to generate text suggestion");
  }
};

export const isOpenAIConfigured = (): boolean => {
  return !!import.meta.env.VITE_OPENAI_API_KEY;
};
