import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoginMutation, useRegisterMutation } from "../store/authSlice";
import { getErrorMessage } from "../helper";

const AuthComponent = () => {
  const navigate = useNavigate();
  const [isRegister, setIsRegister] = useState(true);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    fullName: "",
    confirmPassword: "",
  });

  const [registerUser, { isLoading: registerLoading, error: registerError }] =
    useRegisterMutation();

  const [loginUser, { isLoading: loginLoading, error: loginError }] =
    useLoginMutation();

  const isLoading = registerLoading || loginLoading;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegisterSubmit = async () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      await registerUser({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
      }).unwrap();

      navigate("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  const handleLoginSubmit = async () => {
    try {
      await loginUser({
        email: formData.email,
        password: formData.password,
      }).unwrap();
      navigate("/dashboard");
    } catch (err) {
      console.log(err);
    }
  };

  const errorMessage =
    getErrorMessage(registerError) || getErrorMessage(loginError);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-purple-600 to-indigo-700">
      <div className="w-full max-w-md mx-auto p-8 text-white">
        <h2 className="text-4xl font-bold text-center mb-4">
          {isRegister ? "Register" : "Login"}
        </h2>

        <div className="bg-white/10 p-8 rounded-2xl space-y-4 backdrop-blur-xl">
          {isRegister && (
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/20 outline-none"
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-white/20 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-white/20 outline-none"
          />

          {isRegister && (
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-3 rounded-xl bg-white/20 outline-none"
            />
          )}

          <button
            onClick={isRegister ? handleRegisterSubmit : handleLoginSubmit}
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 font-semibold disabled:opacity-50"
          >
            {isLoading ? "Please wait..." : isRegister ? "Sign Up" : "Login"}
          </button>

          {errorMessage && (
            <p className="text-red-300 text-center text-sm">{errorMessage}</p>
          )}

          <p className="text-center text-sm">
            {isRegister ? "Already have an account?" : "Don’t have an account?"}
            <span
              className="underline cursor-pointer ml-2"
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Login" : "Sign Up"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthComponent;
