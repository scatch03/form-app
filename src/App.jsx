import { useState } from "react";
import RegistrationForm from "./pages/Registration/RegistrationForm";
import SuccessPage from "./pages/Registration/SuccessPage";

const App = () => {
  const [isRegistered, setIsRegistered] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleSuccess = (data) => {
    setSubmittedData(data);
    setIsRegistered(true);
  };

  if (isRegistered) {
    return <SuccessPage data={submittedData} />;
  }

  return <RegistrationForm onSuccess={handleSuccess} />;
};

export default App;

