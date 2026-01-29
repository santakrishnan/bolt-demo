import "./globals.css";
import "@santakrishnan/bolt-design-tokens/tokens.css";
import "@santakrishnan/bolt-design-tokens/themes.css";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";

export const metadata: Metadata = {
  title: "Bolt Design Demo",
  description: "Demo application showcasing Bolt Design System components",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className="theme-default" lang="en" suppressHydrationWarning>
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          disableTransitionOnChange
          enableSystem
        >
          <div className="mx-auto w-full max-w-[1400px] flex-1">{children}</div>
        </ThemeProvider>
      </body>
    </html>
  );
}
