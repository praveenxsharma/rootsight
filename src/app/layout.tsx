import type { Metadata, Viewport } from "next";
import "./globals.css";
import { NavigationMotion } from "@/components/rootsight/NavigationMotion";

// Render each document with the script nonce issued for its request.
export const dynamic = "force-dynamic";

export const viewport: Viewport = {
  themeColor: "#0b0b0b",
  colorScheme: "dark light",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://rootsight.in"),
  title: "ROOTSIGHT | Malware Analysis, OSINT Intelligence, LLM Automation, VAPT & GANDIV",
  description:
    "Rootsight builds static & dynamic app malware analysis to track where data goes, automated OSINT investigation pipelines, custom LLM workflow automation, VAPT services and GANDIV for financial investigations. Startup India (DPIIT) Registered.",
  keywords: [
    "Rootsight",
    "Rootsight Cyber Technologies",
    "Malware Analyzer",
    "Static and Dynamic Analysis",
    "App Data Flow Analysis",
    "OSINT Pipeline",
    "Investigation Intelligence",
    "LLM Workflow Automation",
    "Custom AI Automation",
    "VAPT Services",
    "GANDIV financial investigations",
    "Penetration Testing",
    "Startup India",
  ],
  openGraph: {
    title: "ROOTSIGHT | Malware Analysis, OSINT Intelligence, LLM Automation, VAPT & GANDIV",
    description:
      "Uncover where app data goes with static & dynamic malware analysis, investigate any target with our OSINT pipeline, automate workflows with custom LLMs, secure systems with VAPT and trace stolen funds with GANDIV.",
    siteName: "ROOTSIGHT",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><NavigationMotion /></head>
      <body
        suppressHydrationWarning
        className="antialiased"
      >
        {children}
      </body>
    </html>
  );
}
