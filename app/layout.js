
import "./globals.css";

export const metadata = {
  title: "DINAMO 1948 – Totul pentru culori",
  description:
    "Știri, istorie, jucători, meciuri și comunitatea suporterilor Dinamo București.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}
