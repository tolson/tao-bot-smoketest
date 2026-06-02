"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <main>
        <h1>Thanks for your order!</h1>
        <p>This is a demo checkout — no payment was taken.</p>
      </main>
    );
  }

  return (
    <main>
      <h1>Checkout</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const form = e.currentTarget;
          const emailInput = form.querySelector<HTMLInputElement>("input[type='email']");
          pendo.track("checkout_completed", {
            email_provided: Boolean(emailInput?.value),
            currency: "USD",
          });
          setSubmitted(true);
        }}
      >
        <label>
          Email
          <input type="email" required style={{ marginLeft: "0.5rem" }} />
        </label>
        <button type="submit" style={{ marginLeft: "1rem" }}>
          Place order
        </button>
      </form>
    </main>
  );
}
