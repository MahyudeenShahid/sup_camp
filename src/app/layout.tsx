import type { Metadata } from "next";
import { Inter, Editorial_New, Plus_Jakarta_Sans } from "next/font/google"; // Using generic placeholders for premium fonts
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: '--font-sans' });
// Editorial New is a premium font, we can simulate it with a standard serif for now if not available,
// but the design skill asks for 'PP Editorial New' or similar. We'll use standard next/font/google options.
// For premium serif, 'Playfair Display' is a good substitute.
import { Playfair_Display } from "next/font/google";
const serif = Playfair_Display({ subsets: ["latin"], variable: '--font-serif' });

export const metadata: Metadata = {
  title: "SUP Boarding Kamchatka Camp",
  description: "Join the most breathtaking SUP tours in Kamchatka.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sans.variable} ${serif.variable} font-sans bg-cream-50 text-espresso-900 antialiased`}>
        <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-multiply"></div>
        {children}
      </body>
    </html>
  );
}
