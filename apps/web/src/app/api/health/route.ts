export function GET() {
  return Response.json({
    ok: true,
    service: "web",
    release: process.env.VERCEL_GIT_COMMIT_SHA ?? "local",
  });
}
