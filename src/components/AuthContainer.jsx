import React, { useState } from "react";
import SignIn from "./SignIn";
import SignUp from "./SignUp";

const AuthContainer = () => {
  // Lifted state: shared between SignIn and SignUp
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [showSignUp, setShowSignUp] = useState(false);

  const handleSignIn = (userData) => {
    setIsSignedIn(true);
    setCurrentUser(userData);
    console.log("✅ Sign-in successful:", userData);
  };

  const handleSignUp = (userData) => {
    setIsSignedIn(true);
    setCurrentUser(userData);
    console.log("✅ Sign-up successful:", userData);
  };

  const switchToSignUp = () => setShowSignUp(true);
  const switchToSignIn = () => setShowSignUp(false);

  // Success state after authentication
  if (isSignedIn && currentUser) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-12 rounded-3xl shadow-2xl max-w-md w-full text-center border">
          <div className="w-24 h-24 bg-green-500 rounded-full mx-auto mb-8 flex items-center justify-center">
            <span className="text-3xl text-white">✓</span>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Welcome, {currentUser.name || currentUser.email}!
          </h2>
          <p className="text-gray-600 text-lg">
            Authentication successful. State lifted and shared correctly.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      {showSignUp ? (
        <SignUp 
          onSignUp={handleSignUp}
          onNavigateToSignIn={switchToSignIn}
        />
      ) : (
        <SignIn 
          onSignIn={handleSignIn}
          onNavigateToSignUp={switchToSignUp}
        />
      )}
    </div>
  );
};

export default AuthContainer;