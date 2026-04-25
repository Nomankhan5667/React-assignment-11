// components/RegistrationForm.jsx
import React, { useState } from "react";
import LivePreview from "./LivePreview";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    acceptTerms: false,
  });

  const [passwordError, setPasswordError] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });

    if (name === "password" || name === "confirmPassword") {
      const newPassword = name === "password" ? value : formData.password;

      const newConfirm =
        name === "confirmPassword" ? value : formData.confirmPassword;

      if (newPassword !== newConfirm) {
        setPasswordError("m Passwords do not match");
      } else {
        setPasswordError("");
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert(" Passwords do not match!");
      return;
    }

    console.log(formData);
    alert(" Registration Successful!");
  };

  const isFormValid = () => {
    return (
      formData.fullName.trim() !== "" &&
      formData.email.trim() !== "" &&
      formData.password.trim() !== "" &&
      formData.confirmPassword.trim() !== "" &&
      formData.gender !== "" &&
      formData.acceptTerms === true &&
      formData.password === formData.confirmPassword
    );
  };

  return (
    <>
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-6"> Create Account</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            className="
    w-full
    px-4
    py-3
    rounded-xl
    border-2
    border-gray-200
    bg-white
    text-gray-700
    text-sm
    font-medium
    placeholder:text-gray-400
    outline-none
    transition-all
    duration-300
    focus:border-purple-600
    focus:ring-4
    focus:ring-purple-100
    shadow-sm
    hover:shadow-md
  "
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="
    w-full
    px-4
    py-3
    rounded-xl
    border-2
    border-gray-200
    bg-white
    text-gray-700
    text-sm
    font-medium
    placeholder:text-gray-400
    outline-none
    transition-all
    duration-300
    focus:border-purple-600
    focus:ring-4
    focus:ring-purple-100
    shadow-sm
    hover:shadow-md
  "
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="
    w-full
    px-4
    py-3
    rounded-xl
    border-2
    border-gray-200
    bg-white
    text-gray-700
    text-sm
    font-medium
    placeholder:text-gray-400
    outline-none
    transition-all
    duration-300
    focus:border-purple-600
    focus:ring-4
    focus:ring-purple-100
    shadow-sm
    hover:shadow-md
  "
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
            className="
    w-full
    px-4
    py-3
    rounded-xl
    border-2
    border-gray-200
    bg-white
    text-gray-700
    text-sm
    font-medium
    placeholder:text-gray-400
    outline-none
    transition-all
    duration-300
    focus:border-purple-600
    focus:ring-4
    focus:ring-purple-100
    shadow-sm
    hover:shadow-md
  "
          />
          {passwordError && (
            <p className="text-red-500 text-sm">{passwordError}</p>
          )}
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="
    w-full
    px-4
    py-3
    rounded-xl
    border-2
    border-gray-200
    bg-white
    text-gray-700
    text-sm
    font-medium
    outline-none
    transition-all
    duration-300
    focus:border-purple-600
    focus:ring-4
    focus:ring-purple-100
    shadow-sm
    hover:shadow-md
    cursor-pointer
  "
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <label className="flex gap-2">
            <input
              type="checkbox"
              name="acceptTerms"
              checked={formData.acceptTerms}
              onChange={handleChange}
            />
            Accept Terms
          </label>
          <button
            disabled={!isFormValid()}
            type="submit"
            className="
    w-full
    py-3
    rounded-xl
    font-semibold
    text-white
    bg-gradient-to-r
    from-purple-600
    to-indigo-600
    hover:from-purple-700
    hover:to-indigo-700
    transition-all
    duration-300
    shadow-md
    hover:shadow-xl
    hover:-translate-y-1
  "
          >
            Register Now
          </button>
        </form>
      </div>

      <LivePreview formData={formData} />
    </>
  );
};

export default RegistrationForm;
