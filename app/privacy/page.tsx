import type { Metadata } from "next";
import Link from "next/link";
import AnalyticsSettingsButton from "@/components/AnalyticsSettingsButton";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Chính sách quyền riêng tư",
  description: "Thông tin về xử lý ảnh và analytics trên xoanenanh.io.vn.",
  alternates: { canonical: "https://xoanenanh.io.vn/privacy" },
  openGraph: {
    title: "Chính sách quyền riêng tư | Xoanenanh",
    description: "Tìm hiểu cách Xoanenanh xử lý ảnh trên thiết bị và sử dụng analytics.",
    url: "https://xoanenanh.io.vn/privacy",
    siteName: "Xóa Nền Ảnh AI",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/og-xoanenanh.png",
        width: 1734,
        height: 907,
        alt: "Xóa nền ảnh bằng AI với Xoanenanh",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chính sách quyền riêng tư | Xoanenanh",
    description: "Tìm hiểu cách Xoanenanh xử lý ảnh trên thiết bị và sử dụng analytics.",
    images: ["/og-xoanenanh.png"],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="min-h-screen bg-slate-50">
      <div className="px-5 py-12 sm:px-8 sm:py-16">
        <article className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 md:p-12">
          <Link href="/" className="text-sm font-medium text-blue-700 hover:underline">
            ← Về trang chủ
          </Link>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Chính sách quyền riêng tư
          </h1>
          <p className="mt-3 text-sm text-slate-500">Cập nhật ngày 27/11/2026</p>

          <section className="mt-8 space-y-4 leading-7 text-slate-700">
            <h2 className="text-xl font-semibold text-slate-900">Xử lý ảnh</h2>
            <p>
              Tệp ảnh bạn chọn được chuyển cho mô hình xử lý trong trình duyệt trên
              thiết bị của bạn. Ứng dụng này không gửi tệp ảnh tới API hoặc máy chủ
              của chúng tôi để xóa nền. Ảnh xem trước và kết quả được giữ bằng URL
              tạm trong bộ nhớ trình duyệt và được thu hồi khi thay ảnh hoặc rời trang.
            </p>

            <h2 className="pt-4 text-xl font-semibold text-slate-900">Phân tích truy cập</h2>
            <p>
              Google Analytics và Vercel Analytics chỉ được tải sau khi bạn chọn
              “Đồng ý”. Nếu từ chối, các công cụ này không được tải. Khi đồng ý,
              nhà cung cấp có thể xử lý dữ liệu kỹ thuật và cách bạn sử dụng trang
              theo chính sách riêng của họ.
            </p>
            <p>
              Lựa chọn được lưu trong bộ nhớ cục bộ của trình duyệt dưới khóa
              <code className="mx-1 rounded bg-slate-100 px-1.5 py-0.5 text-sm">
                xoanenanh.analytics-consent
              </code>
              . Bạn có thể đổi lựa chọn bất cứ lúc nào bằng nút bên dưới.
            </p>
          </section>

          <div className="mt-8">
            <AnalyticsSettingsButton />
          </div>
        </article>
      </div>
      </main>
      <Footer />
    </>
  );
}
