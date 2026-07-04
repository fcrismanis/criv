import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import {
  buildInternalCookieValue,
  getInternalCookieMaxAge,
  getInternalCookieName,
  isValidInternalCookie,
  isValidInternalToken,
} from "@/lib/internal-auth";

export function proxy(request: NextRequest) {
  const cookieName = getInternalCookieName();
  const existingCookie = request.cookies.get(cookieName)?.value;

  if (isValidInternalCookie(existingCookie)) {
    return NextResponse.next();
  }

  const token = request.nextUrl.searchParams.get("token");
  if (isValidInternalToken(token)) {
    const cleanUrl = new URL(request.nextUrl);
    cleanUrl.searchParams.delete("token");

    const response = NextResponse.redirect(cleanUrl);
    response.cookies.set(cookieName, buildInternalCookieValue()!, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: getInternalCookieMaxAge(),
    });
    return response;
  }

  return NextResponse.rewrite(new URL("/internal-access", request.url));
}

export const config = {
  matcher: ["/crm", "/crm/:path*", "/janaina", "/control"],
};
