
const SuccessPage = ({ data }) => {
  return (
    <div className="success-page">
      <h1>Реєстрація успішна! 🎉</h1>
      <p>Дякуємо за реєстрацію, {data.personal.firstName}!</p>
    </div>
  );
};

export default SuccessPage;
