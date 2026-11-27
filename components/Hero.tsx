import Link from "next/link";
import { ArrowDown, ShieldCheck, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-50">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-19rem] size-[38rem] -translate-x-1/2 rounded-full bg-blue-100/70 blur-3xl" />
        <div className="absolute right-[-10rem] top-40 size-72 rounded-full bg-indigo-100/60 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 text-center sm:px-8 md:pb-16 md:pt-24">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/80 px-3.5 py-2 text-sm font-medium text-blue-800 shadow-sm">
          <Sparkles size={15} className="text-blue-600" />
          AI xử lý ngay trên thiết bị của bạn
        </div>

        <h1 className="mx-auto mt-7 max-w-4xl text-balance text-4xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-5xl md:text-6xl md:leading-[1.08]">
          Xóa nền ảnh online,
          <span className="block text-blue-700">nhanh gọn và miễn phí</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
          Tách chủ thể khỏi nền và tải ảnh PNG trong suốt. Chọn ảnh JPG, PNG hoặc
          WEBP — không cần cài phần mềm hay tạo tài khoản.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="#tool"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:-translate-y-0.5 hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Chọn ảnh để bắt đầu
            <ArrowDown size={17} />
          </Link>
          <span className="inline-flex items-center gap-2 text-sm text-slate-500">
            <ShieldCheck size={17} className="text-emerald-600" />
            Ảnh không được gửi lên máy chủ để xử lý
          </span>
        </div>
      </div>
    </section>
  );
}
