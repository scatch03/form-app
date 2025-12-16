import { useFormContext } from "react-hook-form";
import FormInput from "../../../components/form/FormInput";

const Step1Personal = () => {
  const {
    formState: { errors },
  } = useFormContext();

  const personalErrors = errors.personal || {};

  return (
    <div>
      <h2>Крок 1: Особиста інформація</h2>
      <FormInput
        name="personal.firstName"
        label="Ім'я"
        error={personalErrors.firstName?.message}
      />
      <FormInput
        name="personal.lastName"
        label="Прізвище"
        error={personalErrors.lastName?.message}
      />
      <FormInput
        name="personal.email"
        label="Email"
        type="email"
        error={personalErrors.email?.message}
      />
      <FormInput
        name="personal.password"
        label="Пароль"
        type="password"
        error={personalErrors.password?.message}
      />
      <FormInput
        name="personal.confirmPassword"
        label="Підтвердження пароля"
        type="password"
        error={personalErrors.confirmPassword?.message}
      />
    </div>
  );
};

export default Step1Personal;
