import { useCallback } from "react";

export const useStepValidation = (
  schema,
  getValues,
  setError,
  clearErrors,
  fieldPrefix
) => {
  return useCallback(() => {
    const allValues = getValues();
    const stepData = fieldPrefix
      ? allValues[fieldPrefix]
      : allValues;

    clearErrors();

    const result = schema.safeParse(stepData);
    if (!result.success) {
      result.error.issues.forEach((issue) => {
        const path = issue.path.join(".");
        const fieldName = fieldPrefix
          ? `${fieldPrefix}.${path}`
          : path;
        setError(fieldName, {
          type: "zod",
          message: issue.message,
        });
      });
      return false;
    }
    return true;
  }, [schema, getValues, setError, clearErrors, fieldPrefix]);
};
