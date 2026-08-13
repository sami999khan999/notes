"use client";

import React, { useState } from "react";

// Declare a refresh count variable to track how many times the component re-renders.
let refresheCount = 0;

// Define a type for the form data structure, containing username, email, and password fields.
type formType = {
  username: string;
  email: string;
  password: string;
};

const Form = () => {
  // Use React's useState hook to manage the form state, initializing the form with empty fields.
  const [form, setForm] = useState<formType>({
    username: "",
    email: "",
    password: "",
  });

  // This function handles input changes and updates the corresponding form field.
  // It uses event delegation to access the input name and value, and then updates the form state.
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    console.log(form); // Log the current form state to the console after every change.
  };

  // This function handles the form submission, preventing the default page refresh.
  // It logs the current form data, then resets the form fields to empty strings.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevents page reload on form submission.
    console.log(form); // Logs the form data.
    setForm({ username: "", email: "", password: "" }); // Resets the form state.
  };

  // Increment the refresh count whenever the component re-renders.
  refresheCount++;

  return (
    <>
      {/* Display the refresh count at the top of the page to track component re-renders. */}
      <h1>{refresheCount}</h1>

      {/* Center the form in the middle of the screen using Tailwind CSS utility classes. */}
      <div className="flex justify-center items-center h-screen">
        <form className="bg-teal-900 rounded-md" onSubmit={handleSubmit}>
          <div className="p-8 flex flex-col items-center gap-y-4">
            {/* Input field for the username */}
            <div className="flex flex-col">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                name="username"
                id="username"
                value={form.username}
                onChange={handleChange}
              />
            </div>

            {/* Input field for the email */}
            <div className="flex flex-col">
              <label htmlFor="email">E-mail</label>
              <input
                type="email"
                name="email"
                id="email"
                value={form.email}
                onChange={handleChange}
              />
            </div>

            {/* Input field for the password */}
            <div className="flex flex-col">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                name="password"
                id="password"
                value={form.password}
                onChange={handleChange}
              />
            </div>

            {/* Submit button to trigger the form submission */}
            <button type="submit">Submit</button>
          </div>
        </form>
      </div>
    </>
  );
};

export default Form;
