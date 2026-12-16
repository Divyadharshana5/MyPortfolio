import "./globals.css";
import "./portfolio.css";
import Header from "./Component/Header";

export const metadata = {
  title: "Divyadharshana P — Software Developer",
  description:
    "Chennai-based software developer building React interfaces and Laravel applications. Smart India Hackathon 2024 finalist.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
