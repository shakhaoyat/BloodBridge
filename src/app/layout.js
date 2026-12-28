import { Cormorant_Garamond, Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/hooks/useAuth";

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

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakartaSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF7F2] text-[#141619] font-sans selection:bg-[#6E1423]/15 selection:text-[#4F0D18]">
        <AuthProvider>{children}</AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#141619",
              color: "#FAF7F2",
              border: "1px solid rgba(184, 150, 90, 0.25)",
              borderRadius: "12px",
              fontSize: "13px",
              padding: "12px 16px",
              boxShadow: "0 12px 32px rgba(20, 22, 25, 0.18)",
            },
          }}
        />
      </body>
    </html>
  );
}
