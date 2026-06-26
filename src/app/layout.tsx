import type { Metadata } from "next";
import { ThemeProvider } from "@/providers/theme-provider";
import { QueryProvider } from "@/providers/query-provider";
import { ReminderModal } from "@/components/shared/ReminderModal";
import { AIChatWidget } from "@/components/shared/AIChatWidget";
import { AuthOverlay } from "@/components/shared/AuthOverlay";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alert Guard - Smart Alert & Reminder Management",
  description: "Alert Guard helps you organize business, family, and financial dues with smart alerts, notification channels, calendar sync, and AI-driven cash flow insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <AuthOverlay />
            {children}
            <ReminderModal />
            <AIChatWidget />
            <div className="toast-container" id="global-toast-container"></div>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
