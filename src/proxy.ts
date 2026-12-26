import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const CANONICAL_HOST = "goodasgoldtech.com";
const WWW_HOST = "www.goodasgoldtech.com";

function getRequestHost(request: NextRequest) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = forwardedHost ?? request.headers.get("host") ?? request.nextUrl.host;
  return host.split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

export function proxy(request: NextRequest) {
  if (getRequestHost(request) !== WWW_HOST) {
    return NextResponse.next();
  }

  const redirectUrl = request.nextUrl.clone();
  redirectUrl.protocol = "https:";
  redirectUrl.hostname = CANONICAL_HOST;
  redirectUrl.port = "";

  return NextResponse.redirect(redirectUrl, 301);
}
