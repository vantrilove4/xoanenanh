"use client";

import { useEffect, useRef, useState } from "react";
import UploadBox from "./UploadBox";
import ImagePanel from "./ImagePanel";
import ActionPanel from "./ActionPanel";
import { useImage } from "@/hooks/useImage";
import { removeBg } from "@/lib/removeBackground";

export default function Workspace() {
  const requestId = useRef(0);
  const processing = useRef(false);
  const mounted = useRef(true);
  const pendingFile = useRef<File | null>(null);
  const [processError, setProcessError] = useState<string | null>(null);
  const [progressLabel, setProgressLabel] = useState<string | null>(null);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      requestId.current += 1;
      pendingFile.current = null;
    };
  }, []);

  const { file, original, result, loading, setLoading, setResult, upload } = useImage();

  function getProgressLabel(key: string): string {
    if (key.startsWith("fetch:")) return "Đang tải mô hình AI lần đầu…";
    if (key === "compute:decode") return "Đang đọc ảnh…";
    if (key === "compute:inference") return "AI đang nhận diện chủ thể…";
    if (key === "compute:mask") return "Đang tách nền…";
    if (key === "compute:encode") return "Đang tạo ảnh PNG…";
    return "Đang xử lý ảnh…";
  }

  function processFile(targetFile: File) {
    if (processing.current || !mounted.current) return;

    const currentRequest = ++requestId.current;
    processing.current = true;
    setProcessError(null);
    setProgressLabel("Đang khởi tạo AI…");
    setLoading(true);

    void removeBg(targetFile, (key) => {
      if (mounted.current && currentRequest === requestId.current) {
        setProgressLabel(getProgressLabel(key));
      }
    })
      .then((output) => {
        if (!mounted.current || currentRequest !== requestId.current) {
          URL.revokeObjectURL(output);
          return;
        }
        setResult(output);
      })
      .catch((error: unknown) => {
        if (!mounted.current || currentRequest !== requestId.current) return;
        console.error("Remove background failed:", error);
        const message = error instanceof Error ? error.message.toLowerCase() : "";
        setProcessError(
          message.includes("fetch") || message.includes("network")
            ? "Không tải được mô hình AI. Hãy kiểm tra kết nối mạng rồi thử lại."
            : "Xử lý ảnh không thành công. Hãy thử ảnh khác hoặc bấm thử lại.",
        );
      })
      .finally(() => {
        processing.current = false;
        if (!mounted.current) return;

        const nextFile = pendingFile.current;
        if (nextFile) {
          pendingFile.current = null;
          processFile(nextFile);
        } else {
          setLoading(false);
          setProgressLabel(null);
        }
      });
  }

  function handleUpload(nextFile: File) {
    requestId.current += 1;
    setProcessError(null);
    upload(nextFile);
    if (processing.current) {
      pendingFile.current = nextFile;
      return;
    }
    processFile(nextFile);
  }

  function handleRemove() {
    if (file) processFile(file);
  }

  return (
    <section id="tool" aria-labelledby="tool-title" className="scroll-mt-24 px-5 pb-10 sm:px-8">
      <h2 id="tool-title" className="sr-only">Tải ảnh lên để xóa nền</h2>
      <div className="mx-auto max-w-5xl">
        <UploadBox onUpload={handleUpload} disabled={loading} fileName={file?.name ?? null} />

        {file && (
          <>
            <ImagePanel
              original={original}
              result={result}
              loading={loading}
              progressLabel={progressLabel}
            />
            <ActionPanel
              loading={loading}
              result={result}
              error={processError}
              onRemove={handleRemove}
            />
          </>
        )}
      </div>
    </section>
  );
}
