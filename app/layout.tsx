import type { Metadata } from "next";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xoanenanh.io.vn"),

  title: {
    default: "Xóa Nền Ảnh Online Miễn Phí | PNG Trong Suốt | Xoanenanh",
    template: "%s | Xoanenanh",
  },

  description:
    "Xóa nền ảnh online bằng AI, tải PNG trong suốt. Hỗ trợ JPG, PNG, WEBP; xử lý ngay trên trình duyệt, miễn phí và không cần đăng ký.",

  authors: [
    {
      name: "xoanenanh.io.vn",
      url: "https://xoanenanh.io.vn",
    },
  ],

  creator: "xoanenanh.io.vn",
  publisher: "xoanenanh.io.vn",

  robots: {
    index: true,
    follow: true,
    nocache: false,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://xoanenanh.io.vn",
  },

  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://xoanenanh.io.vn",
    siteName: "Xóa Nền Ảnh AI",

    title: "Xóa Nền Ảnh Online Miễn Phí bằng AI",

    description:
      "Tách nền ảnh và tải PNG trong suốt. Hỗ trợ JPG, PNG, WEBP; xử lý trên trình duyệt, không cần đăng ký.",

    images: [
      {
        url: "/og-xoanenanh.png",
        width: 1734,
        height: 907,
        alt: "Xóa Nền Ảnh AI",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "Xóa Nền Ảnh Online Miễn Phí",

    description:
      "Tách nền ảnh JPG, PNG, WEBP và tải xuống PNG trong suốt ngay trên trình duyệt.",

    images: ["/og-xoanenanh.png"],
  },

  category: "technology",

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Xóa Nền Ảnh Online",
    url: "https://xoanenanh.io.vn/",
    description:
      "Công cụ xóa nền ảnh online miễn phí bằng AI. Hỗ trợ PNG, JPG và WEBP.",
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",

    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "VND",
    },
  };

  return (
    <html lang="vi">
      <body className="antialiased">
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd),
          }}
        />

        {children}
        <AnalyticsConsent />
      </body>
    </html>
  );
}
