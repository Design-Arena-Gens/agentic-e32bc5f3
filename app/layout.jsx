import "./globals.css";

export const metadata = {
  title: "Neon Cargo Icon",
  description:
    "Cyber futuristic app icon concept showcasing a dark glass shipping container with glowing neon elements."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
