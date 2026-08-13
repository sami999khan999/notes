"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

type FormValues = {
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const HookFormAsnc = () => {
  const { register, control, handleSubmit, formState, getValues } =
    useForm<FormValues>({
      // `defaultValues` is an asynchronous function that fetches data from an API and populates the form with the retrieved values as initial values.
      defaultValues: async () => {
        // Fetch the user data from the specified URL.
        const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const user = await res.json();

        // Return the fetched data as default form values.
        // The `username` and `email` fields are populated with the API data,
        // while the `password` is manually set to "password" (for example purposes).
        return {
          username: user.name, // Default value for username is fetched from the API.
          email: user.email, // Default value for email is fetched from the API.
          password: "password", // Default password is hardcoded as "password".
          confirmPassword: "",
        };
      },
      // Validation mode determines when the validation should be triggered.
      mode: "onBlur", // Validation occurs when the form is submitted. All fields are validated at once.

      // Other validation modes include:

      // 1. "onChange": Validation is triggered every time the input value changes.
      //    Useful for real-time feedback but may cause performance issues in larger forms.

      // 2. "onBlur": Validation is triggered when the input field loses focus.
      //    Good for providing feedback after the user has finished typing in a field.

      // 3. "all": Validation is triggered on every input change and on blur,
      //    providing the most immediate feedback but potentially overwhelming for users.

      // 4. "onTouched": Validation is triggered only for fields that have been touched (focused and then blurred).
      //    This is a middle-ground approach, providing feedback after the user interacts with a field.
    });
  const { errors } = formState;

  const submitForm = (data: FormValues) => {
    console.log(data);
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <form
        className="flex flex-col w-[40%]"
        onSubmit={handleSubmit(submitForm)}
        noValidate
      >
        {/*========================= Username field with validation =========================*/}
        <div className="form-field">
          <label htmlFor="username">Username</label>

          <input
            type="text"
            id="username"
            {...register("username", {
              required: "Username is required",
            })}
          />
          <p>{errors.username?.message}</p>
        </div>

        {/*========================= Email field with validation =========================*/}
        <div className="form-field">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: "Invalid email address",
              },
              validate: {
                notAdmin: (fieldValue) => {
                  return (
                    !fieldValue.startsWith("admin") ||
                    "Use a different email address"
                  );
                },

                badDomain: (fieldValue) => {
                  return (
                    !fieldValue.endsWith("badDomain.com") ||
                    "Domain not allowed"
                  );
                },

                emailAvailable: async (fieldValue) => {
                  // Make an asynchronous API request to check if the provided email is already in use.
                  // The 'fieldValue' represents the current value of the email field.

                  const res = await fetch(
                    // The fetch request sends a query parameter 'email' with the user's email value to the URL.
                    `https://jsonplaceholder.typicode.com/users?email=${fieldValue}`
                  );

                  const user = await res.json(); // Parse the response as JSON to get the user data.

                  // Return true if the email is not in use (user length is 0) or an error message if the email is taken.
                  return user.length == 0 || "Email already in use";
                  // If the email is available (no users found with that email), validation passes.
                  // If the email exists, return the error message "Email already in use".
                },
              },
            })}
          />
          <p>{errors.email?.message}</p>
        </div>

        {/*========================= Password field with validation =========================*/}
        <div className="form-field">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            {...register("password", {
              required: "Password is required",
            })}
          />
          <p>{errors.password?.message}</p>
        </div>

        <button type="submit">Submit</button>
      </form>

      <DevTool control={control} />
    </div>
  );
};

export default HookFormAsnc;
