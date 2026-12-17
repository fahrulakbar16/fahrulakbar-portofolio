import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fahrul Akbar – Portofolio",
  description:
    "Fullstack Developer yang membangun sistem informasi dengan Laravel, Vue.js, dan MySQL — dari aplikasi manajemen kos hingga sistem puskesmas yang terhubung ke BPJS dan SATUSEHAT.",
  openGraph: {
    title: "Fahrul Akbar – Portofolio",
    description:
      "KosMates (aplikasi manajemen kos) dan Sistem Informasi Puskesmas dengan bridging BPJS, PCare, dan SATUSEHAT.",
    images: ["/projects/kosmates-dashboard.jpg"],
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#f7f7f4",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${spaceGrotesk.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <head>
        {/* Turn on scroll animations before first paint, unless the visitor prefers reduced motion. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-motion','')",
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
