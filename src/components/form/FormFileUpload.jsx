import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import ErrorMessage from "./ErrorMessage";

const FormFileUpload = ({ name, label, error }) => {
  const { register, setValue, watch } = useFormContext();
  const file = watch(name);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (file instanceof File) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setPreview(null);
  }, [file]);

  const handleChange = (e) => {
    const f = e.target.files?.[0];
    setValue(name, f || null, { shouldValidate: true });
  };

  return (
    <div className="form-field">
      <span>{label}</span>
      <input type="file" accept="image/*" onChange={handleChange} />
      {preview && (
        <div className="avatar-preview">
          <img src={preview} alt="avatar preview" />
        </div>
      )}
      <ErrorMessage message={error} />
    </div>
  );
};

export default FormFileUpload;
