import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const ForgotSuccess: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const email = (location.state as { email: string })?.email || "your email";

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow rounded-lg p-8 w-full max-w-md text-center">
        <div className="flex justify-center mb-4">
          <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center">
            <span className="text-green-600 text-3xl">📧</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-2">Check your email</h2>
        <p className="text-gray-600 mb-6">
          We&apos;ve sent password reset instructions to <br />
          <span className="font-medium">{email}</span>
        </p>

        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white w-full py-2 rounded font-semibold hover:bg-blue-700 transition mb-4"
        >
          Back to Sign In
        </button>

        <p className="text-sm text-gray-500">
          Didn&apos;t receive the email?{" "}
          <a href="#" className="text-blue-600 hover:underline">
            Try again
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotSuccess;
