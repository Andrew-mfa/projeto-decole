import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Projeto Decole — Transformação Feminina Premium",
    template: "%s | Projeto Decole",
  },
  description:
    "O programa de emagrecimento e transformação feminina mais completo do Brasil. Planos personalizados, acompanhamento médico e nutricional, comunidade ativa e resultados reais.",
  keywords: [
    "emagrecimento",
    "dieta",
    "transformação corporal",
    "nutricionista",
    "saúde feminina",
    "perda de peso",
    "projeto decole",
  ],
  authors: [{ name: "Projeto Decole" }],
  creator: "Projeto Decole",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://projetodecole.com.br",
    title: "Projeto Decole — Transformação Feminina Premium",
    description:
      "O programa de emagrecimento e transformação feminina mais completo do Brasil.",
    siteName: "Projeto Decole",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Projeto Decole",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projeto Decole — Transformação Feminina Premium",
    description:
      "O programa de emagrecimento e transformação feminina mais completo do Brasil.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fdf2f8" },
    { media: "(prefers-color-scheme: dark)", color: "#0f0a14" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${inter.variable} ${outfit.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "white",
                color: "#0f0a14",
                borderRadius: "16px",
                border: "1px solid rgba(236, 72, 153, 0.15)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                fontFamily: "var(--font-inter)",
                fontSize: "14px",
                fontWeight: "500",
              },
              success: {
                iconTheme: {
                  primary: "#ec4899",
                  secondary: "white",
                },
              },
              error: {
                iconTheme: {
                  primary: "#f43f5e",
                  secondary: "white",
                },
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
