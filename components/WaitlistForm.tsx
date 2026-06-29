"use client";

import { FormEvent, useState } from "react";

type SubmitState = "idle" | "loading" | "success" | "error";

export default function WaitlistForm() {
  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;

    setState("loading");
    setMessage("");

    const form = new FormData(formElement);
    const payload = {
      fullName: String(form.get("fullName") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      city: String(form.get("city") || "").trim(),
      role: String(form.get("role") || "customer"),
      interest: String(form.get("interest") || "").trim(),
      company: String(form.get("company") || "").trim(), // honeypot
    };

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Unable to join waitlist.");
      }

      setState("success");
      setMessage(data.message || "You have successfully joined the LaundryLink waitlist.");
      formElement.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="waitlist-card" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="eyebrow">Early access</span>
        <h2>Join the LaundryLink waitlist</h2>
        <p>
          Be among the first customers, vendors, and partners to receive launch updates.
        </p>
      </div>

      <label>
        Full name
        <input name="fullName" type="text" placeholder="Enter your full name" required />
      </label>

      <label>
        Email address
        <input name="email" type="email" placeholder="you@example.com" required />
      </label>

      <label>
        Phone number
        <input name="phone" type="tel" placeholder="+234..." />
      </label>

      <label>
        City / Area
        <input name="city" type="text" placeholder="Ibadan, Lagos, Abuja..." />
      </label>

      <label>
        I am joining as
        <select name="role" defaultValue="customer">
          <option value="customer">Customer</option>
          <option value="vendor">Laundry vendor / Dry cleaner</option>
          <option value="both">Both customer and vendor</option>
          <option value="other">Partner / Supporter</option>
        </select>
      </label>

      <label>
        What interests you most?
        <textarea
          name="interest"
          rows={4}
          placeholder="Pickup and delivery, vendor registration, order tracking, partnership, etc."
        />
      </label>

      <label className="hidden-field" aria-hidden="true">
        Company
        <input name="company" tabIndex={-1} autoComplete="off" />
      </label>

      <button type="submit" disabled={state === "loading"}>
        {state === "loading" ? "Joining..." : "Join waitlist"}
      </button>

      {message && <p className={`form-message ${state}`}>{message}</p>}
    </form>
  );
}
