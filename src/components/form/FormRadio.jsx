import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormRadio = ({ name, label, options, error }) => {
  const { register } = useFormContext();

  return (
    <div className="form-field">
      <span>{label}</span>
      <div className="radio-group">
        {options.map((opt) => (
          <label key={opt.value} className="radio-item">
            <input
              type="radio"
              value={opt.value}
              {...register(name)}
            />
            {opt.label}
          </label>
        ))}
      </div>
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormRadio;
