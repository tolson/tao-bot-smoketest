export default function HomePage() {
  return (
    <main>
      <h1>Welcome to the Tao Bot Smoketest store</h1>
      <p>A tiny demo storefront for exercising Novus.</p>
      <button
        type="button"
        onClick={() => {
          /* TODO: track "homepage_cta_clicked" via pendo */
          window.location.href = "/cart";
        }}
      >
        Go shopping
      </button>
    </main>
  );
}
