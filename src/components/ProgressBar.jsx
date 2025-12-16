const ProgressBar = ({ currentStep, totalSteps }) => {
  const percent = (currentStep / totalSteps) * 100;
  return (
    <div className="progress-bar">
      <div className="progress-inner" style={{ width: `${percent}%` }} />
    </div>
  );
};

export default ProgressBar;
