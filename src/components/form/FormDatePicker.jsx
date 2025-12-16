import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormDatePicker = ({ name, label, error, ...rest }) => {
  const { register } = useFormContext();

  return (
    <div className="form-field">
      <label>
        <span>{label}</span>
        <input type="date" {...register(name)} {...rest} />
      </label>
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormDatePicker;
