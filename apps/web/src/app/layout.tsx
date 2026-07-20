import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { TRPCReactProvider } from "@/trpc/react";
import "./styles.css";

export const metadata: Metadata = {
  title: "Idea Starter",
  description: "Start with a problem. Ship the smallest proof.",
};

export const viewport: Viewport = {
  themeColor: "#f4efdf",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <TRPCReactProvider>{children}</TRPCReactProvider>
      </body>
    </html>
  );
}
