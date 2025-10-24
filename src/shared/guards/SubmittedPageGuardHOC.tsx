import { withRouteGuard } from "./withRouteGuard";
import { infoFormSchema } from "@/modules/info-form";
import { SubmittedPage } from "@/pages/Submitted/SubmittedPage";

const SUBMITTED_PAGE_GUARD_CONFIG = {
  storageKey: "government-social-support-form-data",
  validationSchema: infoFormSchema,
  redirectPath: "/",
  clearOnInvalid: true,
};

export const GuardedSubmittedPage = withRouteGuard(
  SubmittedPage,
  SUBMITTED_PAGE_GUARD_CONFIG
);

export const submittedPageStorageUtils = {
  save: (data: any) => {
    try {
      localStorage.setItem(
        SUBMITTED_PAGE_GUARD_CONFIG.storageKey,
        JSON.stringify(data)
      );
      console.log("Form data saved to localStorage");
    } catch (error) {
      console.error("Error saving form data to localStorage:", error);
    }
  },

  get: () => {
    try {
      const storedData = localStorage.getItem(
        SUBMITTED_PAGE_GUARD_CONFIG.storageKey
      );
      if (!storedData) return null;
      return JSON.parse(storedData);
    } catch (error) {
      console.error("Error getting form data from localStorage:", error);
      return null;
    }
  },

  clear: () => {
    try {
      localStorage.removeItem(SUBMITTED_PAGE_GUARD_CONFIG.storageKey);
      console.log("Form data cleared from localStorage");
    } catch (error) {
      console.error("Error clearing form data from localStorage:", error);
    }
  },

  exists: () => {
    return (
      localStorage.getItem(SUBMITTED_PAGE_GUARD_CONFIG.storageKey) !== null
    );
  },
};
