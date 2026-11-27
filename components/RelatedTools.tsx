import { ArrowUpRight } from "lucide-react";

export default function RelatedTools() {
  return (
    <section
      aria-labelledby="related-tools-title"
      className="border-t border-slate-200 bg-white px-5 py-14 sm:px-8 sm:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
          Công cụ trực tuyến
        </p>
        <h2
          id="related-tools-title"
          className="mt-2 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl"
        >
          Thêm công cụ miễn phí hữu ích
        </h2>

        <article className="mt-6 max-w-2xl rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
          <p className="text-sm font-semibold text-blue-700">QRFree</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-950">
            Tạo và quét mã QR trực tuyến
          </h3>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">
            Tạo mã QR cho website, Wi-Fi, email hoặc văn bản; quét mã ngay trên thiết bị mà không cần đăng ký.
          </p>
          <a
            href="https://qrfree.io.vn/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            QRFree — tạo và quét mã QR miễn phí
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </article>
      </div>
    </section>
  );
}
