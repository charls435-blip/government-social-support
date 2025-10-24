import { type InfoFormSchema } from "@/modules/info-form";

export interface FormSubmissionResponse {
  success: boolean;
  submissionId: string;
  message: string;
  timestamp: string;
}

export interface FormSubmissionError {
  success: false;
  error: string;
  code: string;
  timestamp: string;
}

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const submitFormData = async (
  _formData: InfoFormSchema
): Promise<FormSubmissionResponse> => {
  const delayTime = Math.random() * 2000 + 1000;
  await delay(delayTime);

  const submissionId = `SUB-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 9)}`;

  const response: FormSubmissionResponse = {
    success: true,
    submissionId,
    message: "Form submitted successfully",
    timestamp: new Date().toISOString(),
  };

  console.log("Form submission successful:", response);
  return response;
};

export const submitFormDataWithRetry = async (
  formData: InfoFormSchema,
  _maxRetries: number = 3
): Promise<FormSubmissionResponse> => {
  console.log(`Form submission attempt`);
  return await submitFormData(formData);
};

export const saveSubmissionToStorage = (data: {
  formData: InfoFormSchema;
  submissionResponse: FormSubmissionResponse;
}): void => {
  try {
    const submissionData = {
      ...data,
      submittedAt: new Date().toISOString(),
      version: "1.0.0",
    };

    localStorage.setItem(
      "form-submission-data",
      JSON.stringify(submissionData)
    );
    console.log("Submission data saved to localStorage");
  } catch (error) {
    console.error("Failed to save submission data to localStorage:", error);
  }
};

export const getSubmissionFromStorage = (): {
  formData: InfoFormSchema;
  submissionResponse: FormSubmissionResponse;
  submittedAt: string;
  version: string;
} | null => {
  try {
    const storedData = localStorage.getItem("form-submission-data");
    if (!storedData) return null;

    return JSON.parse(storedData);
  } catch (error) {
    console.error("Failed to get submission data from localStorage:", error);
    return null;
  }
};

export const clearSubmissionFromStorage = (): void => {
  try {
    localStorage.removeItem("form-submission-data");
    console.log("Submission data cleared from localStorage");
  } catch (error) {
    console.error("Failed to clear submission data from localStorage:", error);
  }
};
