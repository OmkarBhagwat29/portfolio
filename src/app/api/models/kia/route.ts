// app/api/images/route.ts
import fs from "fs";
import path from "path";

export async function GET() {
  const directory = "models/glb/kia/standard-panels";
  const publicDirectory = path.join(process.cwd(), "public", directory);

  try {
    const files = fs
      .readdirSync(publicDirectory)
      .filter((file) => [".glb"].includes(path.extname(file).toLowerCase()));

    return new Response(JSON.stringify(files), { status: 200 });
  } catch {
    return new Response(JSON.stringify({ error: "Failed to read files" }), {
      status: 500,
    });
  }
}
