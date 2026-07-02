import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getUploadAuthParams } from "@imagekit/next/server";

// Provides a short-lived signature so the admin dashboard can upload
// product images directly to ImageKit from the browser (no file ever
// touches our server / MongoDB — only the resulting URL is stored).
export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { token, expire, signature } = getUploadAuthParams({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY as string,
    publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY as string,
  });

  return NextResponse.json({
    token,
    expire,
    signature,
    publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY,
  });
}
