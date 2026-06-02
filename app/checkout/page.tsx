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
          const email = new FormData(form).get("email") as string;
          pendo.track("checkout_completed", {
            email,
          });
          setSubmitted(true);
        }}
      >
        <label>
          Email
          <input name="email" type="email" required style={{ marginLeft: "0.5rem" }} />
        </label>
        <button type="submit" style={{ marginLeft: "1rem" }}>
          Place order
        </button>
      </form>
    </main>
  );
}
