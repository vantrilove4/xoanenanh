import Link from "next/link";
import { ArrowUpRight, Image as ImageIcon } from "lucide-react";

export default function Navbar() {
  return (
    <>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg">
        Bỏ qua điều hướng, đến nội dung
      </a>
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Xoanenanh — trang chủ" className="group flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition group-hover:bg-blue-700">
            <ImageIcon size={20} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-[15px] font-bold tracking-tight text-slate-950">Xoanenanh</span>
            <span className="mt-0.5 block text-xs text-slate-500">Xóa nền ảnh online</span>
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="flex items-center gap-2 sm:gap-6">
          <Link href="/#features" className="hidden text-sm font-medium text-slate-600 transition hover:text-blue-700 sm:inline">
            Cách dùng
          </Link>
          <Link href="/blog" className="px-2 py-2 text-sm font-medium text-slate-600 transition hover:text-blue-700">
            Blog
          </Link>
          <Link
            href="/#tool"
            className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Tải ảnh lên
            <ArrowUpRight size={15} />
          </Link>
        </nav>
        </div>
      </header>
    </>
  );
}
