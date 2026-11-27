import { removeBackground } from "@imgly/background-removal";

export type RemoveBackgroundProgress = (key: string, current: number, total: number) => void;

export async function removeBg(
  file: File,
  onProgress?: RemoveBackgroundProgress,
): Promise<string> {
  const blob = await removeBackground(file, {
    progress: (key, current, total) => onProgress?.(key, current, total),
  });

  return URL.createObjectURL(blob);
}
