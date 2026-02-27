import React, { useState } from "react";

const SignIn = ({ onSignIn, onNavigateToSignUp }) => {
  // State co-location: form state lives in this component
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Derived state: computed value based on form inputs
  const isFormValid = email.trim() !== "" && password.trim() !== "";

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid) return;

    setIsLoading(true);
    
    // Simulate API call with delay to show loading state
    setTimeout(() => {
      setIsLoading(false);
      onSignIn({ email }); // Lift state to parent
    }, 1500);
  };

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-2xl shadow-xl border">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
        Sign In
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            placeholder="Enter your email"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            placeholder="Enter your password"
          />
        </div>

        <button
          type="submit"
          disabled={!isFormValid || isLoading}
          className={`w-full py-3 px-6 rounded-xl font-semibold text-white transition-all duration-200 transform ${
            isFormValid && !isLoading
              ? "bg-blue-600 hover:bg-blue-700 hover:scale-[1.02] shadow-lg"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Don't have an account?{" "}
        <button
          onClick={onNavigateToSignUp}
          className="font-medium text-blue-600 hover:text-blue-700 underline"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
};

export default SignIn;