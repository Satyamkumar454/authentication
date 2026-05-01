import type { Metadata } from "next";
import "./globals.css";
import ToasterProvider from "./ToasterProvider";

export const metadata: Metadata = {
  title: "Auth System",
  description: "A full-stack authentication system built with Next.js and MongoDB.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <ToasterProvider />
      </body>
    </html>
  );
}
