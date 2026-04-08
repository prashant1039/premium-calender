import "../styles/globals.css";

export const metadata = {
  title: "Premium Calendar",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}