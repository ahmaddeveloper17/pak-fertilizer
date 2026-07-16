"use client";
import { upload } from "@imagekit/next";

export type UploadedImage = { url: string; fileId: string };

/**
 * Uploads a file directly from the browser to ImageKit using a short-lived
 * signature from /api/upload-auth. The file never passes through our server.
 */
export async function uploadToImageKit(file: File): Promise<UploadedImage> {
  const authRes = await fetch("/api/upload-auth");
  if (!authRes.ok) throw new Error("Could not get upload authorization");
  const { token, expire, signature, publicKey } = await authRes.json();

  const result = await upload({
    file,
    fileName: file.name,
    token,
    expire,
    signature,
    publicKey,
    folder: "/pak-fertilizer/products",
    useUniqueFileName: true,
  });

  return { url: result.url as string, fileId: result.fileId as string };
}
