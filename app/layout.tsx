import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tao Bot Smoketest",
  description: "A tiny demo storefront used to exercise Novus setup + the convention gate.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: "2rem" }}>
        <nav style={{ marginBottom: "2rem" }}>
          <a href="/" style={{ marginRight: "1rem" }}>
            Home
          </a>
          <a href="/cart" style={{ marginRight: "1rem" }}>
            Cart
          </a>
          <a href="/checkout">Checkout</a>
        </nav>
        {children}
      </body>
    </html>
  );
}
