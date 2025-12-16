import React from "react";
import { useFormContext } from "react-hook-form";
import FormCheckbox from "../../../components/form/FormCheckbox";

const maskPassword = (password) =>
  password ? "●".repeat(Math.max(password.length, 8)) : "";

const Step4Review = ({ onEditStep }) => {
  const { watch, formState } = useFormContext();
  const { errors } = formState;

  const data = watch();

  const avatar = data.additional.avatar;
  const [avatarPreview, setAvatarPreview] = React.useState(null);

  React.useEffect(() => {
    if (avatar instanceof File) {
      const url = URL.createObjectURL(avatar);
      setAvatarPreview(url);
      return () => URL.revokeObjectURL(url);
    }
    setAvatarPreview(null);
  }, [avatar]);

  return (
    <div>
      <h2>Крок 4: Перегляд та підтвердження</h2>

      {/* Особиста інформація */}
      <section className="review-section">
        <div className="review-header">
          <h3>Особиста інформація</h3>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onEditStep(1)}
          >
            Редагувати
          </button>
        </div>
        <p>Ім'я: {data.personal.firstName}</p>
        <p>Прізвище: {data.personal.lastName}</p>
        <p>Email: {data.personal.email}</p>
        <p>Пароль: {maskPassword(data.personal.password)}</p>
      </section>

      {/* Адреса */}
      <section className="review-section">
        <div className="review-header">
          <h3>Адреса</h3>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onEditStep(2)}
          >
            Редагувати
          </button>
        </div>
        <p>Країна: {data.address.country}</p>
        <p>Місто: {data.address.city}</p>
        <p>Вулиця: {data.address.street}</p>
        <p>Будинок: {data.address.building}</p>
        <p>Квартира: {data.address.apartment || "—"}</p>
        <p>Поштовий індекс: {data.address.postalCode}</p>
      </section>

      {/* Додаткова інформація */}
      <section className="review-section">
        <div className="review-header">
          <h3>Додаткова інформація</h3>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => onEditStep(3)}
          >
            Редагувати
          </button>
        </div>
        <p>Телефон: {data.additional.phone}</p>
        <p>Дата народження: {data.additional.birthDate}</p>
        <p>
          Стать:{" "}
          {data.additional.gender === "male"
            ? "Чоловіча"
            : data.additional.gender === "female"
            ? "Жіноча"
            : "Інше"}
        </p>
        {avatarPreview && (
          <div>
            <p>Аватар:</p>
            <img
              src={avatarPreview}
              alt="avatar preview"
              className="avatar-preview-img"
            />
          </div>
        )}
        <p>Про себе: {data.additional.bio || "—"}</p>
      </section>

      {/* Згоди */}
      <section className="review-section">
        <h3>Згоди</h3>
        <FormCheckbox
          name="agreements.acceptTerms"
          label={
            <>
              Я приймаю{" "}
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("Тут може бути modal з умовами :)");
                }}
              >
                умови використання
              </a>
            </>
          }
          error={errors.agreements?.acceptTerms?.message}
        />
        <FormCheckbox
          name="agreements.subscribeNewsletter"
          label="Я хочу отримувати новини на email"
          error={errors.agreements?.subscribeNewsletter?.message}
        />
      </section>
    </div>
  );
};

export default Step4Review;
