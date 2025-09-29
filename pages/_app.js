// File: pages/_app.js (INCORRECT EXAMPLE)

import "../styles/globals.css";

const someVariable = 42; // This line is fine

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

// export { someVariable }; // <-- DO NOT ADD ANOTHER EXPORT HERE!

// import "../styles/globals.css";

// export default function App({ Component, pageProps }) {
//   return <Component {...pageProps} />;
// }

// // File: next.config.js (Next.js configuration)
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   swcMinify: true,
//   images: {
//     domains: ["www.gstatic.com"],
//   },
// };

// module.exports = nextConfig;
