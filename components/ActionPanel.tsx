"use client";

import { Download, LoaderCircle, Sparkles } from "lucide-react";

interface Props {
  loading: boolean;
  result: string | null;
  error: string | null;
  onRemove: () => void;
}

export default function ActionPanel({ loading, result, error, onRemove }: Props) {
  function downloadImage() {
    if (!result) return;

    const link = document.createElement("a");
    link.href = result;
    link.download = "xoa-nen-anh.png";
    link.click();
  }

  return (
    <section aria-label="Tác vụ với ảnh" aria-live="polite" className="mt-5 flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          aria-busy={loading}
          disabled={loading}
          onClick={onRemove}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:bg-blue-400"
        >
          {loading ? <LoaderCircle size={17} className="animate-spin" /> : <Sparkles size={17} />}
          {loading
            ? "Đang tách nền..."
            : error
              ? "Thử lại"
              : result
                ? "Xử lý lại ảnh"
                : "Xóa nền ảnh"}
        </button>

        {result && (
          <button
            type="button"
            onClick={downloadImage}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Download size={17} />
            Tải ảnh PNG
          </button>
        )}
      </div>

      {error && <p role="alert" className="text-center text-sm font-medium text-red-700">{error}</p>}
    </section>
  );
}
