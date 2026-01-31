import { Roboto } from "next/font/google";
import "./globals.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata = {
  title: "Best Physiotherapist in Varanasi | Home Visit & Clinic Treatment",
  description:
    "Certified physiotherapist in Varanasi offering home visit and clinic physiotherapy for back pain, knee pain, paralysis, sports injury and rehabilitation.",
};;

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalBusiness",
              name: "Physiotherapy Clinic Varanasi",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Varanasi",
                addressRegion: "UP",
                addressCountry: "IN",
              },
              telephone: "+918009877517",
              areaServed: "Varanasi",
            }),
          }}
        />
      </head>
      <body className={`${roboto.className} antialiased`}>{children}</body>
    </html>
  );
}
