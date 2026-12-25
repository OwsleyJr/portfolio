import { renderToBuffer } from "@react-pdf/renderer";
import { timingSafeEqual } from "crypto";
import { NextRequest } from "next/server";
import { ResumePdfDocument } from "../../components/Resume/ResumePdfDocument";

export const runtime = "nodejs";

function isValidPrivateKey(provided: string | null, expected: string | undefined): boolean {
  if (!provided || !expected) return false;
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function GET(request: NextRequest) {
  const key = request.nextUrl.searchParams.get("key");
  const download = request.nextUrl.searchParams.get("download") === "1";

  const includePrivatePhone =
    Boolean(process.env.RESUME_PHONE?.trim()) &&
    isValidPrivateKey(key, process.env.RESUME_PRIVATE_TOKEN?.trim());

  const phone = includePrivatePhone ? process.env.RESUME_PHONE?.trim() : undefined;

  const pdfBuffer = await renderToBuffer(ResumePdfDocument({ phone }));
  const body = new Uint8Array(pdfBuffer);

  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="Brandon_Cohen_Resume.pdf"`,
      "Cache-Control": includePrivatePhone
        ? "private, no-store, max-age=0"
        : "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
