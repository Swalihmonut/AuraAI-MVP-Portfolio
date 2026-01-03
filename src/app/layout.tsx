import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  metadataBase: new URL("https://peregrine-io.com"),
  title: "Peregrine Tech Lab | AI & Education Ecosystem",
  description:
    "Bridging the gap between Traditional Arabic Education and Future AI Tech. Home of Nukhba AI and Peregrine Academy.",
  keywords: ["Arabic AI", "EdTech Kerala", "Nukhba", "Resume Scanner"],
  openGraph: {
    title: "Peregrine Tech Lab | AI & Education Ecosystem",
    description:
      "Bridging the gap between Traditional Arabic Education and Future AI Tech. Home of Nukhba AI and Peregrine Academy.",
    url: "https://peregrine-io.com",
    siteName: "Peregrine Tech Lab",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Peregrine Tech Lab",
      },
    ],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

