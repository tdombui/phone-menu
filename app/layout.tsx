import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Phone Menu Simulator",
  description: "IVR Phone Menu Testing Tool for QA Team",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
