import "./globals.css";

export const metadata = {
  title: "Ye Myint Htet — Software Engineer",
  description:
    "Portfolio of Ye Myint Htet, a software engineer building clear, data-rich full-stack systems.",
  openGraph: {
    title: "Ye Myint Htet — Software Engineer",
    description:
      "Full-stack systems for ESG, carbon reporting, and HR management products.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
