import { PageTransition } from "@/components/animations/page-transition";
import Footer from "@/components/footer";
import Header from "@/components/header";
import { ThemeProvider } from "@/components/theme-provider";
import { TRPCNextProvider } from "@/trpc/client";
import { Inter } from "next/font/google";
import type React from "react";
import { ClerkProvider } from "@clerk/nextjs"
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "WebCraft - Modern Website Builder",
  description: "Create beautiful websites with our modern website builder",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${inter.className} min-h-screen bg-background antialiased`}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <div className="relative flex min-h-screen flex-col">
              <Header />
              <PageTransition>
                <main className="flex-1">
                  <TRPCNextProvider>
                    {children}
                    <Toaster />
                  </TRPCNextProvider>
                </main>
              </PageTransition>
              <Footer />
            </div>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
