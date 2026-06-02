import type { Metadata } from "next";
import Script from "next/script";
import PendoInitializer from "./PendoInitializer";

export const metadata: Metadata = {
  title: "Tao Bot Smoketest",
  description: "A tiny demo storefront used to exercise Novus setup + the convention gate.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script
          id="pendo-install"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
(function(apiKey){
    (function(p,e,n,d,o){var v,w,x,y,z;o=p[d]=p[d]||{};o._q=o._q||[];
    v=['initialize','identify','updateOptions','pageLoad','track', 'trackAgent'];for(w=0,x=v.length;w<x;++w)(function(m){
    o[m]=o[m]||function(){o._q[m===v[0]?'unshift':'push']([m].concat([].slice.call(arguments,0)));};})(v[w]);
    y=e.createElement(n);y.async=!0;y.src='https://cdn.pendo-dev.pendo-dev.com/agent/static/'+apiKey+'/pendo.js';
    z=e.getElementsByTagName(n)[0];z.parentNode.insertBefore(y,z);})(window,document,'script','pendo');
})('8b882435-b83e-4e34-977e-d5c30bbaf603');
`,
          }}
        />
      </head>
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, padding: "2rem" }}>
        <PendoInitializer />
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
