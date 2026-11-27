import Link from "next/link";
import { Image as ImageIcon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" aria-label="Xoanenanh — trang chủ" className="flex w-fit items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <ImageIcon size={18} aria-hidden="true" />
            </span>
            <span className="text-sm font-semibold tracking-tight text-slate-900">Xoanenanh</span>
          </Link>

          <nav aria-label="Liên kết cuối trang" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
            <Link href="/blog" className="transition hover:text-blue-700">Blog</Link>
            <Link href="/privacy" className="transition hover:text-blue-700">Quyền riêng tư</Link>
            <a href="https://qrfree.io.vn" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-700">QRFree</a>
            <a href="https://vietdocs.io.vn" target="_blank" rel="noopener noreferrer" className="transition hover:text-blue-700">VietDocs</a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-slate-100 pt-5 text-xs leading-5 text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 xoanenanh.io.vn</span>
          <span>Ảnh được xử lý trên thiết bị của bạn. Analytics chỉ bật khi bạn đồng ý.</span>
        </div>
      </div>
    </footer>
  );
}
