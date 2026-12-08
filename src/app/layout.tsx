import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { HomeExperienceProvider } from "@/components/home-experience";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "John Rain Nacion | Aspiring Software Engineer",
  description:
    "John Rain Nacion is an aspiring Software Engineer building practical web applications.",
  openGraph: {
    title: "John Rain Nacion | Aspiring Software Engineer",
    description:
      "Practical web applications, thoughtful interfaces, and maintainable software.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <HomeExperienceProvider>{children}</HomeExperienceProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
