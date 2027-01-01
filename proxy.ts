import { NextRequest, NextResponse } from "next/server";
import axiosClient from "./lib/services/axiosSevice";
import { UserDetail } from "./lib/reducer/AuthReducer";

export const config = {
  matcher: ["/admin/:path*", "/customer/:path*", "/seller/:path*"],
};

export default async function proxy(req: NextRequest) {
  const token = req.cookies.get("accessToken")?.value;
  if(!token) {
    return NextResponse.redirect(new URL("/login", req.url))
  }
  try {
    const {data: {result}} = await axiosClient.get("/auth/me", {
      headers: {
        Authorization: `Bearer `+token
      }
    }) as {data: {result: UserDetail}}

    const roleRoutes: Record<string, string> = {
      admin: "/admin",
      seller: "/seller",
      customer: "/customer"
    }

    const allowedRoute = roleRoutes[result.role]
    if(!allowedRoute) {
      req.cookies.clear()
      return NextResponse.redirect(new URL('/login', req.url))
    }
    if (!req.nextUrl.pathname.startsWith(allowedRoute)) {
      return NextResponse.redirect(new URL(allowedRoute, req.url))
    }
    return NextResponse.next();
  } catch(exception) {
    console.error(exception)
    return NextResponse.redirect(new URL("/login", req.url))
  }
}