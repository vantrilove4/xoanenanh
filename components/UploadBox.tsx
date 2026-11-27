"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { UploadCloud } from "lucide-react";

interface Props {
  onUpload: (file: File) => void;
  disabled?: boolean;
  fileName?: string | null;
}

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_IMAGE_PIXELS = 25_000_000;
const ACCEPTED_MIME_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
const ACCEPTED_EXTENSIONS = new Set(["png", "jpg", "jpeg", "webp"]);

function inspectImage(file: File): Promise<string | null> {
  const url = URL.createObjectURL(file);

  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(
        image.naturalWidth * image.naturalHeight > MAX_IMAGE_PIXELS
          ? "Ảnh quá lớn. Hãy chọn ảnh có tối đa 25 megapixel."
          : null,
      );
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      resolve("Không đọc được ảnh. Hãy thử tệp PNG, JPG hoặc WEBP khác.");
    };
    image.src = url;
  });
}

export default function UploadBox({ onUpload, disabled = false, fileName }: Props) {
  const inputId = useId();
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const validationId = useRef(0);
  const dragDepth = useRef(0);
  const unavailable = disabled || isValidating;

  useEffect(() => () => {
    validationId.current += 1;
  }, []);

  function handleFile(file: File) {
    const currentValidation = ++validationId.current;
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";

    if (!ACCEPTED_MIME_TYPES.has(file.type) && !ACCEPTED_EXTENSIONS.has(extension)) {
      setIsValidating(false);
      setError("Định dạng chưa được hỗ trợ. Hãy chọn PNG, JPG hoặc WEBP.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setIsValidating(false);
      setError("Tệp ảnh vượt quá giới hạn 20 MB.");
      return;
    }

    setError(null);
    setIsValidating(true);
    void inspectImage(file).then((validationError) => {
      if (currentValidation !== validationId.current) return;
      setIsValidating(false);
      if (validationError) setError(validationError);
      else onUpload(file);
    }).catch(() => {
      if (currentValidation !== validationId.current) return;
      setIsValidating(false);
      setError("Không thể kiểm tra ảnh này. Hãy thử một tệp khác.");
    });
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (file) handleFile(file);
  }

  function handleDragEnter(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (unavailable) return;
    dragDepth.current += 1;
    setIsDragging(true);
  }

  function handleDragLeave(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (unavailable) return;
    dragDepth.current = Math.max(0, dragDepth.current - 1);
    if (dragDepth.current === 0) setIsDragging(false);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    if (!unavailable) event.dataTransfer.dropEffect = "copy";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    dragDepth.current = 0;
    setIsDragging(false);
    if (unavailable) return;

    const file = event.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div
      role="region"
      aria-label="Khu vực chọn hoặc thả ảnh"
      aria-describedby="upload-help upload-status"
      aria-busy={unavailable}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`relative mx-auto max-w-4xl overflow-hidden rounded-3xl border border-dashed bg-white px-6 py-10 text-center shadow-[0_18px_60px_-35px_rgba(15,23,42,0.24)] transition sm:px-12 sm:py-14 ${unavailable ? "border-slate-200 opacity-70" : isDragging ? "border-blue-500 bg-blue-50" : "border-slate-300 hover:border-blue-400 hover:shadow-[0_22px_70px_-35px_rgba(37,99,235,0.35)]"}`}
    >
      <input
        id={inputId}
        type="file"
        accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp"
        disabled={unavailable}
        onChange={handleInputChange}
        className="peer sr-only"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-blue-50/80 to-transparent" />

      <div className="relative flex flex-col items-center">
        <div className="flex size-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
          <UploadCloud size={27} strokeWidth={1.8} />
        </div>

        <h3 className="mt-6 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">
          {fileName ? "Ảnh đã sẵn sàng" : "Thả ảnh vào đây"}
        </h3>
        <p id="upload-help" className="mt-2 max-w-lg truncate text-sm text-slate-500 sm:text-base">
          {fileName ?? "Hoặc chọn ảnh từ thiết bị để bắt đầu xóa nền"}
        </p>

        <label
          htmlFor={inputId}
          aria-disabled={unavailable}
          className={`mt-7 inline-flex min-h-11 items-center justify-center rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue-600 ${unavailable ? "cursor-wait bg-slate-400" : "cursor-pointer bg-blue-600 hover:bg-blue-700"}`}
        >
          {isValidating ? "Đang kiểm tra..." : disabled ? "Đang xử lý..." : fileName ? "Đổi ảnh" : "Chọn ảnh"}
        </label>

        <p className="mt-5 text-xs font-medium tracking-wide text-slate-500">
          PNG, JPG hoặc WEBP <span aria-hidden="true">·</span> Tối đa 20 MB / 25 MP
        </p>
        <p
          id="upload-status"
          role="status"
          aria-live="polite"
          className={`mt-3 min-h-6 text-sm ${unavailable ? "text-blue-700" : "text-red-600"}`}
        >
          {isValidating
            ? "Đang kiểm tra định dạng và kích thước ảnh…"
            : disabled
              ? "Vui lòng đợi xử lý xong trước khi đổi ảnh."
              : error}
        </p>
      </div>
    </div>
  );
}
