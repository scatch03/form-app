import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormCheckbox = ({ name, label, error }) => {
  const { register } = useFormContext();

  return (
    <div className="form-field checkbox-field">
      <label>
        <input type="checkbox" {...register(name)} />
        <span>{label}</span>
      </label>
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormCheckbox;
