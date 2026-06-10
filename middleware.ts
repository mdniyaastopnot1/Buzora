import { auth } from "@/auth";
import { NextResponse } from "next/server";

const legacyRedirects: Record<string, string> = {
  "/index.html": "/",
  "/main/index.html": "/",
  "/business-plan/builder.html": "/business-plan",
  "/mentor-match/mentor-match.html": "/mentor-match",
  "/pitch-practice/pitch.html": "/pitch-practice",
  "/Certificate/certificate.html": "/certificates",
  "/Feedback/feedback.html": "/feedback",
  "/Testimonial/testimonial.html": "/testimonials",
  "/Resources/resources.html": "/resources",
  "/login/login.html": "/login",
};

export default auth((request) => {
  const redirect = legacyRedirects[request.nextUrl.pathname];
  if (redirect) {
    return NextResponse.redirect(new URL(redirect, request.url));
  }
});

export const config = {
  matcher: [
    "/index.html",
    "/main/index.html",
    "/business-plan/builder.html",
    "/mentor-match/mentor-match.html",
    "/pitch-practice/pitch.html",
    "/Certificate/certificate.html",
    "/Feedback/feedback.html",
    "/Testimonial/testimonial.html",
    "/Resources/resources.html",
    "/login/login.html",
    "/dashboard/:path*",
    "/ideas/:path*",
    "/network/:path*",
    "/co-founders/:path*",
    "/communities/:path*",
    "/messages/:path*",
    "/workspace/:path*",
    "/investors/:path*",
    "/mentors/:path*",
    "/jobs/:path*",
    "/showcase/:path*",
    "/ai-assistant/:path*",
    "/academy/:path*",
    "/events/:path*",
    "/services/:path*",
    "/os/:path*",
    "/settings/:path*",
    "/admin/:path*",
    "/onboarding",
  ],
};
