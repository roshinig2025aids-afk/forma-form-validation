"use client";

import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  function nextStep() {
    setError("");

    if (step === 1) {
      if (name.trim() === "") {
        setError("Please enter your full name.");
        return;
      }

      if (email.trim() === "") {
        setError("Please enter your email address.");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        setError("Please enter a valid email address.");
        return;
      }

      setStep(2);
      return;
    }

    if (step === 2) {
      if (password.length < 8) {
        setError("Password must contain at least 8 characters.");
        return;
      }

      if (password !== confirmPassword) {
        setError("Passwords do not match.");
        return;
      }

      setStep(3);
      return;
    }
  }

  function previousStep() {
    setError("");
    setStep(step - 1);
  }

  function finishSetup() {
    setError("");
    setCompleted(true);
  }

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

      <div className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="text-3xl font-bold text-slate-900">
          Welcome to Forma
        </h1>

        <p className="mt-2 text-slate-600">
          Let's get your account set up.
        </p>

        {!completed && (
          <>
            <p className="mt-8 text-sm font-semibold text-blue-600">
              STEP {step} OF 3
            </p>

            <div className="mt-3 h-2 w-full rounded-full bg-slate-200">
              <div
                className="h-2 rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </>
        )}

        {completed ? (

          <div className="mt-8 text-center">
            <h2 className="text-2xl font-bold text-green-600">
              Setup Complete!
            </h2>

            <p className="mt-3 text-slate-600">
              Welcome to Forma, {name}!
            </p>

            <p className="mt-2 text-slate-500">
              Your details have been reviewed successfully.
            </p>
          </div>

        ) : step === 1 ? (

          <>
            <h2 className="mt-8 text-xl font-semibold">
              Personal Information
            </h2>

            <div className="mt-6 space-y-5">

              <div>
                <label className="block font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
                  placeholder="Enter your email"
                />
              </div>

            </div>
          </>

        ) : step === 2 ? (

          <>
            <h2 className="mt-8 text-xl font-semibold">
              Account Details
            </h2>

            <div className="mt-6 space-y-5">

              <div>
                <label className="block font-medium">
                  Password
                </label>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
                  placeholder="Minimum 8 characters"
                />
              </div>

              <div>
                <label className="block font-medium">
                  Confirm Password
                </label>

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
                  placeholder="Confirm your password"
                />
              </div>

            </div>
          </>

        ) : (

          <>
            <h2 className="mt-8 text-xl font-semibold">
              Step 3: Confirmation
            </h2>

            <div className="mt-6 space-y-3 rounded-lg bg-slate-50 p-5">

              <p>
                <strong>Full Name:</strong> {name}
              </p>

              <p>
                <strong>Email:</strong> {email}
              </p>

              <p>
                <strong>Account Details:</strong> Completed
              </p>

            </div>

            <p className="mt-4 text-slate-600">
              Please review your details before completing setup.
            </p>
          </>

        )}

        {error && (
          <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        {!completed && (

          <div className="mt-6 flex gap-3">

            {step > 1 && (
              <button
                type="button"
                onClick={previousStep}
                className="w-1/2 rounded-lg border border-slate-300 px-5 py-3 font-semibold hover:bg-slate-100"
              >
                Back
              </button>
            )}

            {step < 3 ? (

              <button
                type="button"
                onClick={nextStep}
                className="flex-1 rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Continue
              </button>

            ) : (

              <button
                type="button"
                onClick={finishSetup}
                className="flex-1 rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
              >
                Complete Setup
              </button>

            )}

          </div>

        )}

      </div>
    </main>
  );
}