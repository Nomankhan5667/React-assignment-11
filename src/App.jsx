// App.jsx
import React from "react";
import RegistrationForm from "./components/RegistrationForm";
import LivePreview from "./components/LivePreview";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-500 to-indigo-600 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <RegistrationForm />
            {/* <LivePreview /> */}
          </div>
        </div>

        <p className="text-center text-purple-100 text-xs mt-6">
          © 2024 Registration System | Secure & Encrypted
        </p>
      </div>
    </div>
  );
};

export default App;
