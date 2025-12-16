import { useFormContext } from "react-hook-form";
import FormInput from "../../../components/form/FormInput";
import FormDatePicker from "../../../components/form/FormDatePicker";
import FormRadio from "../../../components/form/FormRadio";
import FormFileUpload from "../../../components/form/FormFileUpload";
import FormTextarea from "../../../components/form/FormTextarea";

const Step3Additional = () => {
  const {
    formState: { errors },
  } = useFormContext();

  const additionalErrors = errors.additional || {};

  return (
    <div>
      <h2>Крок 3: Додаткова інформація</h2>
      <FormInput
        name="additional.phone"
        label="Номер телефону"
        error={additionalErrors.phone?.message}
      />
      <FormDatePicker
        name="additional.birthDate"
        label="Дата народження"
        error={additionalErrors.birthDate?.message}
      />
      <FormRadio
        name="additional.gender"
        label="Стать"
        options={[
          { label: "Чоловіча", value: "male" },
          { label: "Жіноча", value: "female" },
          { label: "Інше", value: "other" },
        ]}
        error={additionalErrors.gender?.message}
      />
      <FormFileUpload
        name="additional.avatar"
        label="Аватар (опціонально)"
        error={additionalErrors.avatar?.message}
      />
      <FormTextarea
        name="additional.bio"
        label="Про себе (опціонально)"
        maxLength={500}
        error={additionalErrors.bio?.message}
      />
    </div>
  );
};

export default Step3Additional;
