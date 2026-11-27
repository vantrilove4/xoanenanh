"use client";

import { useEffect, useRef, useState } from "react";

export function useImage() {
  const [original, setOriginal] = useState<string | null>(null);
  const [result, setResultState] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const originalUrl = useRef<string | null>(null);
  const resultUrl = useRef<string | null>(null);

  function upload(file: File) {
    if (originalUrl.current) URL.revokeObjectURL(originalUrl.current);
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);

    const nextOriginalUrl = URL.createObjectURL(file);
    originalUrl.current = nextOriginalUrl;
    resultUrl.current = null;
    setFile(file);
    setOriginal(nextOriginalUrl);
    setResultState(null);
  }

  function setResult(url: string | null) {
    if (resultUrl.current && resultUrl.current !== url) {
      URL.revokeObjectURL(resultUrl.current);
    }

    resultUrl.current = url;
    setResultState(url);
  }

  useEffect(() => () => {
    if (originalUrl.current) URL.revokeObjectURL(originalUrl.current);
    if (resultUrl.current) URL.revokeObjectURL(resultUrl.current);
  }, []);

  return {
    file,
    original,
    result,
    loading,
    setLoading,
    setResult,
    upload,
  };
}
