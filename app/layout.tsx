import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ApolloProvider } from "@/components/providers/apollo-provider";
import { QueryProvider } from "@/components/providers/query-provider";
import { ToastProvider } from "@/components/providers/toast-provider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AutoApply AI - Your Personal AI Career Agent",
  description: "Upload your resume once. Six specialized AI agents scout, tailor, and apply to jobs on your behalf across India and the globe.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body>
        <QueryProvider>
          <ApolloProvider>
            {children}
            <ToastProvider />
          </ApolloProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
