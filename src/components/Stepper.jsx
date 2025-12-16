
const labels = [
  "Особиста інформація",
  "Адреса",
  "Додаткова інформація",
  "Підтвердження",
];

const Stepper = ({ currentStep }) => {
  return (
    <div className="stepper">
      {labels.map((label, index) => {
        const step = index + 1;
        const state =
          step < currentStep ? "done" : step === currentStep ? "current" : "next";
        return (
          <div key={label} className={`step step-${state}`}>
            <div className="step-circle">{step}</div>
            <div className="step-label">{label}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
