import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: "Socket.io should be mounted through a custom server in production deployments.",
  });
}
