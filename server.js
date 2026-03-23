import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 8000;

const CONTENT_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
};

const server = http.createServer(async (request, response) => {
  try {
    const targetPath = resolveRequestPath(request.url);
    const file = await readFile(targetPath);
    const extension = path.extname(targetPath);

    response.writeHead(200, {
      "Content-Type": CONTENT_TYPES[extension] ?? "application/octet-stream",
      "Cache-Control": "no-store",
    });
    response.end(file);
  } catch (error) {
    const statusCode = error.code === "ENOENT" ? 404 : 500;
    const message =
      statusCode === 404 ? "Not found" : "Unable to serve the requested file";

    response.writeHead(statusCode, {
      "Content-Type": "text/plain; charset=utf-8",
    });
    response.end(message);
  }
});

server.listen(PORT, () => {
  console.log(`Snake game available at http://localhost:${PORT}`);
});

function resolveRequestPath(requestUrl = "/") {
  const parsed = new URL(requestUrl, `http://localhost:${PORT}`);
  const pathname = parsed.pathname === "/" ? "/index.html" : parsed.pathname;
  const normalized = path.normalize(path.join(__dirname, pathname));

  if (!normalized.startsWith(__dirname)) {
    throw new Error("Invalid path");
  }

  return normalized;
}
