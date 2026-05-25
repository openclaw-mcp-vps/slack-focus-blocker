import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Slack Focus Blocker — Block Distracting Channels During Deep Work",
  description: "Browser extension that blocks specific Slack channels and DMs during focus sessions. Customizable schedules, subscription management, and sync across devices."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="92283d39-8063-49c9-b502-d9ca7e1f4bc6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
