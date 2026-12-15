import { connection } from "next/server";

/** Lightweight healthcheck endpoint for Docker and Traefik. */
export async function GET() {
  await connection();
  return Response.json(
    { status: "ok", timestamp: new Date().toISOString() },
    {
      status: 200,
      headers: { "Cache-Control": "no-store" },
    },
  );
}
