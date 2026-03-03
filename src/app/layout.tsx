import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MerchantLogos - Free Merchant & Brand Logo Collection",
  description: "High quality merchant and brand logos in SVG and PNG format. Free download. Perfect for payment integrations, e-commerce, and apps.",
  keywords: ["merchant logos", "brand logos", "payment logos", "visa logo", "mastercard logo", "paypal logo", "svg logos", "png logos"],
  openGraph: {
    title: "MerchantLogos",
    description: "Free high-quality merchant & brand logos in SVG & PNG",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
