import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "StreakBack – Habit Streak Recovery",
  description: "Recover from broken habit streaks with personalized AI motivation and recovery plans."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="1129510a-de4a-4285-baa1-900875d86384"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
