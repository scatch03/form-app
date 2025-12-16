import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormSelect = ({ name, label, options, error, ...rest }) => {
  const { register } = useFormContext();

  return (
    <div className="form-field">
      <label>
        <span>{label}</span>
        <select {...register(name)} {...rest}>
          <option value="">Оберіть...</option>
          {options.map((opt) => (
            <option key={opt.value || opt.code} value={opt.value || opt.code}>
              {opt.label || opt.name}
            </option>
          ))}
        </select>
      </label>
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormSelect;
