import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Ajin Chundakkattu Raju — Full-Stack & AI Developer",
  description:
    "Portfolio of Ajin Chundakkattu Raju — Next.js developer exploring AI & ML to build scalable applications.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="bg-[#09090b] text-zinc-100 font-sans antialiased selection:bg-[#00f5a0]/25 selection:text-[#00f5a0]">
        {children}
      </body>
    </html>
  );
}
