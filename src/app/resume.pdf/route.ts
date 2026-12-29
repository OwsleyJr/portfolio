import { renderToBuffer } from "@react-pdf/renderer";
import { NextRequest } from "next/server";
import { ResumePdfDocument } from "../../components/Resume/ResumePdfDocument";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const download = searchParams.get("download") === "1";
  const pdfBuffer = await renderToBuffer(ResumePdfDocument({}));
  const body = new Uint8Array(pdfBuffer);

  return new Response(body, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="Brandon_Cohen_Resume.pdf"`,
      "Cache-Control": searchParams.has("key")
        ? "private, no-store, max-age=0"
        : "public, max-age=3600, s-maxage=86400",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
