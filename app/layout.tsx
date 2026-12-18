import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Dawa Diary — Your health history, wherever you go",
  description: "A patient-controlled health record that travels across hospitals.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
