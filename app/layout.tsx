import type { Metadata } from "next";
import "./globals.css";
import { CursorFollower } from "@/components/templates/CursorFollower";

export const metadata: Metadata = {
  title: "Kapil Kharal — Software Engineer & Designer",
  description: "Personal portfolio of Kapil Kharal, software engineer and designer based in Nepal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CursorFollower />
        {children}
      </body>
    </html>
  );
}