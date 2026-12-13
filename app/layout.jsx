import { JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";
import Header from "./Component/Header";
import PageTransition from "./Component/PageTransition";
import StairTransition from "./Component/StairTransition";
import BackgroundAnimation from "./Component/BackgroundAnimation";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jetbrainsMono",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Divyadharshana P — Software Developer",
  description:
    "Portfolio of Divyadharshana P, Software Developer specializing in React.js, PHP, Laravel, Java Spring Boot, and MERN stack.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        <BackgroundAnimation />
        <Header />
        <StairTransition />
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
