import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    return NextResponse.next();
  },
  {
    pages: {
      signIn: "/auth/signin",
    },
  }
);

// Protect these route prefixes
export const config = {
  matcher: ["/dashboard/:path*", "/trade/:path*", "/community/:path*"],
};
