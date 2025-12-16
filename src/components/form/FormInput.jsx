import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormInput = ({
  name,
  label,
  type = "text",
  error,
  ...rest
}) => {
  const { register } = useFormContext();
  return (
    <div className="form-field">
      <label>
        <span>{label}</span>
        <input type={type} {...register(name)} {...rest} />
      </label>
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormInput;

