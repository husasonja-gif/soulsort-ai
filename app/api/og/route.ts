import { NextResponse } from "next/server";
import { site } from "@/lib/site";

const title = `${site.name} | Executive coaching and team workshops on power at work`;
const description =
  "Executive coaching and team workshops on corporate power dynamics, by Sonja Sefrin (MA Psychology). For leaders and teams in Amsterdam.";

/** Legacy share endpoint. Kept so old scrapers still get current brand copy. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const linkId = searchParams.get("linkId");
  const url = linkId ? `${site.url}/r/${linkId}` : site.url;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${url}" />
  <meta property="og:site_name" content="${site.name}" />
  <meta property="og:image" content="${site.url}/opengraph-image" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${description}" />
  <meta name="twitter:image" content="${site.url}/opengraph-image" />
  <meta http-equiv="refresh" content="0;url=${url}" />
</head>
<body>
  <p>Redirecting to <a href="${url}">${url}</a></p>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      "Content-Type": "text/html",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      Pragma: "no-cache",
      Expires: "0",
    },
  });
}
