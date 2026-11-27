import { LoaderCircle } from "lucide-react";
import Image from "next/image";

interface Props {
  original: string | null;
  result: string | null;
  loading: boolean;
  progressLabel: string | null;
}

export default function ImagePanel({ original, result, loading, progressLabel }: Props) {
  return (
    <section aria-label="Xem trước ảnh gốc và kết quả" className="mt-8 grid gap-5 md:grid-cols-2">
      <figure className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <figcaption className="flex items-center justify-between gap-3 px-1 pb-3">
          <span className="text-sm font-semibold text-slate-900">Ảnh gốc</span>
          <span className="text-xs text-slate-500">Trước khi xóa nền</span>
        </figcaption>
        <div className="checkerboard relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl">
          {original && (
            <Image
              src={original}
              alt="Ảnh gốc được chọn để xóa nền"
              width={1200}
              height={900}
              unoptimized
              className="relative z-10 max-h-full max-w-full object-contain"
            />
          )}
        </div>
      </figure>

      <figure className="min-w-0 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
        <figcaption className="flex items-center justify-between gap-3 px-1 pb-3">
          <span className="text-sm font-semibold text-slate-900">Kết quả PNG</span>
          <span className="text-xs text-slate-500">Nền trong suốt</span>
        </figcaption>
        <div className="checkerboard relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl">
          {result ? (
            <Image
              src={result}
              alt="Ảnh PNG sau khi đã xóa nền"
              width={1200}
              height={900}
              unoptimized
              className="relative z-10 max-h-full max-w-full object-contain"
            />
          ) : (
            <div className="relative z-10 flex flex-col items-center gap-2 px-6 text-center text-sm text-slate-500">
              {loading ? (
                <>
                  <LoaderCircle size={22} className="animate-spin text-blue-600" aria-hidden="true" />
                  <span role="status">{progressLabel ?? "AI đang xử lý ảnh…"}</span>
                </>
              ) : (
                <span>Kết quả sẽ xuất hiện ở đây</span>
              )}
            </div>
          )}
        </div>
      </figure>
    </section>
  );
}
