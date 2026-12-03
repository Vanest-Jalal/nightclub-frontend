"use client";

import { useState } from "react";

export default function Newsletter() {
  const [message, setMessage] = useState("");

  /* Håndtering af submit */
  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get("email");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/newsletters`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        },
      );

      /* Feedback baseret på API'ets svar */
      if (response.ok) {
        setMessage(
          "You're on the list! Stay tuned for the latest nightclub news.",
        );
      } else if (response.status === 409) {
        setMessage(
          "This email address is already subscribed to our newsletter.",
        );
      } else if (response.status === 400) {
        setMessage("Please enter a valid email address.");
      } else {
        setMessage(
          "Unable to complete your subscription. Please try again later.",
        );
      }
    } catch {
      setMessage(
        "Unable to connect. Please try again later.",
      );
    }
  }

  return (
    <section className="py-10 px-6 text-center bg-(--color-black) font-(--font-weight-medium)">
      <h2 className="uppercase text-(length:--font-size-event-meta) lg:text-(length:--font-size-nav)">
        Want The Latest Night Club News
      </h2>
      <p className="mt-6 max-w-60 mx-auto font-(--font-weight-medium) lg:text-(length:--font-size-body) lg:max-w-none">
        Subscribe to our newsletter and never miss an
        <span className="text-(--color-pink-500)">
          {" "}
          Event
        </span>
      </p>

      {/* Email */}
      <form
        className="flex flex-col items-center gap-5 mt-10 lg:flex-row lg:max-w-3xl lg:mx-auto"
        onSubmit={handleSubmit}
      >
        <input
          type="email"
          aria-label="Email address"
          name="email"
          placeholder="Enter Your Email"
          required
          className="w-full border-b-2 p-3 placeholder:text-(--color-white)"
        />
        {/* Subscribe */}
        <button
          type="submit"
          className="uppercase border-y-2 py-3 px-8"
        >
          Subscribe
        </button>
      </form>
      {/* Feedback til brugeren*/}
      <p className="text-(--color-pink-500)">{message}</p>
    </section>
  );
}
