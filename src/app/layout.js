import { Cormorant_Garamond, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/hooks/useAuth";
import { ThemeProvider } from "@/components/ThemeProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "BloodBridge — Voluntary Blood & Humanitarian Network",
  description:
    "Connecting voluntary blood donors with patients in critical need — fast, verified, and dignified.",
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('bloodbridge-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans selection:bg-[#650D1B]/20 selection:text-[#650D1B] dark:selection:bg-[#C5A46D]/25 dark:selection:text-[#FAF8F3]">
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: "#242424",
                color: "#FAF8F3",
                border: "1px solid rgba(197, 164, 109, 0.3)",
                borderRadius: "12px",
                fontSize: "13px",
                padding: "12px 16px",
                boxShadow: "0 12px 32px rgba(0, 0, 0, 0.22)",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
