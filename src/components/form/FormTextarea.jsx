import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormTextarea = ({ name, label, error, maxLength, ...rest }) => {
  const { register, watch } = useFormContext();
  const value = watch(name) || "";
  const count = value.length;

  return (
    <div className="form-field">
      <label>
        <span>{label}</span>
        <textarea
          {...register(name)}
          maxLength={maxLength}
          {...rest}
        />
      </label>
      {maxLength && (
        <div className="char-counter">
          {count}/{maxLength}
        </div>
      )}
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormTextarea;
