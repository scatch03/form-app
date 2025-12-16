import { useEffect } from "react";
import { REGISTRATION_STORAGE_KEY } from "../utils/constants";

export const loadPersistedForm = () => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = localStorage.getItem(REGISTRATION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

export const useFormPersist = (watch, currentStep) => {
  useEffect(() => {
    if (typeof window === "undefined") {
        return;
    }

    const subscription = watch((value) => {
      const state = {
        currentStep,
        formData: value,
        lastSaved: new Date().toISOString(),
      };
      localStorage.setItem(
        REGISTRATION_STORAGE_KEY,
        JSON.stringify(state)
      );
    });

    return () => subscription.unsubscribe();
  }, [watch, currentStep]);
};
