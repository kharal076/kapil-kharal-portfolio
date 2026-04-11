import type { Metadata } from "next";
import { CursorFollower } from "@/components/templates/CursorFollower";
import "./globals.css";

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