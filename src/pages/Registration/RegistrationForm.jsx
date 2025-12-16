import React, { useState } from "react";
import {
  useForm,
  FormProvider,
} from "react-hook-form";
import "./../../styles/registration.css";
import ProgressBar from "../../components/ProgressBar";
import Stepper from "../../components/Stepper";
import { useFormPersist, loadPersistedForm } from "../../hooks/useFormPersist";
import { useStepValidation } from "../../hooks/useStepValidation";

import { step1Schema } from "../../validation/step1Schema";
import { step2Schema } from "../../validation/step2Schema";
import { step3Schema } from "../../validation/step3Schema";
import { step4Schema } from "../../validation/step4Schema";

import Step1Personal from "./steps/Step1Personal";
import Step2Address from "./steps/Step2Address";
import Step3Additional from "./steps/Step3Additional";
import Step4Review from "./steps/Step4Review";
import { REGISTRATION_STORAGE_KEY } from "../../utils/constants";

const TOTAL_STEPS = 4;

const defaultFormData = {
  personal: {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  },
  address: {
    country: "",
    city: "",
    street: "",
    building: "",
    apartment: "",
    postalCode: "",
  },
  additional: {
    phone: "",
    birthDate: "",
    gender: "",
    avatar: null,
    bio: "",
  },
  agreements: {
    acceptTerms: false,
    subscribeNewsletter: false,
  },
};

const RegistrationForm = ({ onSuccess }) => {
  const persisted = loadPersistedForm();
  const [currentStep, setCurrentStep] = useState(
    persisted?.currentStep || 1
  );

  const methods = useForm({
    defaultValues: persisted?.formData || defaultFormData,
    mode: "onBlur",
  });

  const {
    handleSubmit,
    getValues,
    setError,
    clearErrors,
    watch,
    reset,
  } = methods;

  // Якщо структура змінилася — можна зробити reset
  React.useEffect(() => {
    if (persisted?.formData) {
      reset(persisted.formData);
    }
  }, []); // eslint-disable-line

  useFormPersist(watch, currentStep);

  const validateStep1 = useStepValidation(
    step1Schema,
    () => getValues().personal,
    (name, err) => setError(`personal.${name}`, err),
    () => clearErrors("personal"),
    null // ми вже передаємо тільки personal, так що null
  );

  const validateStep2 = useStepValidation(
    step2Schema,
    () => getValues().address,
    (name, err) => setError(`address.${name}`, err),
    () => clearErrors("address"),
    null
  );

  const validateStep3 = useStepValidation(
    step3Schema,
    () => getValues().additional,
    (name, err) => setError(`additional.${name}`, err),
    () => clearErrors("additional"),
    null
  );

  const validateStep4 = useStepValidation(
    step4Schema,
    () => getValues().agreements,
    (name, err) => setError(`agreements.${name}`, err),
    () => clearErrors("agreements"),
    null
  );

  const goNext = async () => {
    let valid = false;
    if (currentStep === 1) valid = validateStep1();
    if (currentStep === 2) valid = validateStep2();
    if (currentStep === 3) valid = validateStep3();
    if (!valid) return;
    setCurrentStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const goBack = () => {
    setCurrentStep((s) => Math.max(1, s - 1));
  };

  const onEditStep = (step) => {
    setCurrentStep(step);
  };

  const onSubmit = () => {
    // фінальна перевірка 4 кроку
    const ok4 = validateStep4();
    if (!ok4) {
      setCurrentStep(4);
      return;
    }
    const all = getValues();
    // очищаємо localStorage
    localStorage.removeItem(REGISTRATION_STORAGE_KEY);
    onSuccess(all);
  };

  return (
    <div className="registration-container">
      <h1>Реєстрація користувача</h1>
      <ProgressBar currentStep={currentStep} totalSteps={TOTAL_STEPS} />
      <Stepper currentStep={currentStep} />

      <FormProvider {...methods}>
        <form
          className="registration-form"
          onSubmit={handleSubmit(onSubmit)}
        >
          {currentStep === 1 && <Step1Personal />}
          {currentStep === 2 && <Step2Address />}
          {currentStep === 3 && <Step3Additional />}
          {currentStep === 4 && (
            <Step4Review onEditStep={onEditStep} />
          )}

          <div className="form-navigation">
            {currentStep > 1 && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={goBack}
              >
                Назад
              </button>
            )}

            {currentStep < 4 && (
              <button
                type="button"
                className="btn"
                onClick={goNext}
              >
                Далі
              </button>
            )}

            {currentStep === 4 && (
              <button type="submit" className="btn">
                Зареєструватись
              </button>
            )}
          </div>
        </form>
      </FormProvider>
    </div>
  );
};

export default RegistrationForm;
