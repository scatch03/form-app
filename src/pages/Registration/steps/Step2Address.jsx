import { useFormContext } from "react-hook-form";
import { countries } from "../../../utils/countries";
import FormInput from "../../../components/form/FormInput";
import FormSelect from "../../../components/form/FormSelect";

const Step2Address = () => {
  const {
    formState: { errors },
  } = useFormContext();

  const addressErrors = errors.address || {};

  const countryOptions = countries.map((c) => ({
    value: c.code,
    label: c.name,
  }));

  return (
    <div>
      <h2>Крок 2: Адреса</h2>
      <FormSelect
        name="address.country"
        label="Країна"
        options={countryOptions}
        error={addressErrors.country?.message}
      />
      <FormInput
        name="address.city"
        label="Місто"
        error={addressErrors.city?.message}
      />
      <FormInput
        name="address.street"
        label="Вулиця"
        error={addressErrors.street?.message}
      />
      <FormInput
        name="address.building"
        label="Номер будинку"
        error={addressErrors.building?.message}
      />
      <FormInput
        name="address.apartment"
        label="Квартира (опціонально)"
        error={addressErrors.apartment?.message}
      />
      <FormInput
        name="address.postalCode"
        label="Поштовий індекс"
        error={addressErrors.postalCode?.message}
      />
    </div>
  );
};

export default Step2Address;
