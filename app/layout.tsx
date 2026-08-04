import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Absensi App",
  description: "Aplikasi absensi karyawan",
};

const ENABLE_SUPPRESS_HYDRATION_WARNING = true;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      {...(ENABLE_SUPPRESS_HYDRATION_WARNING
        ? { suppressHydrationWarning: true }
        : {})}
      className={`${poppins.variable} h-full antialiased`}
    >
      <body
        {...(ENABLE_SUPPRESS_HYDRATION_WARNING
          ? { suppressHydrationWarning: true }
          : {})}
        className="min-h-screen bg-background text-text flex flex-col"
      >
        {children}
      </body>
    </html>
  );
}
