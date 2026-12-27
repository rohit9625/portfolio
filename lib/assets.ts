import fs from "node:fs";
import path from "node:path";

/**
 * Checks whether a referenced asset (e.g. "/images/projects/natively-cover.webp")
 * actually exists under /public so pages never render broken <img> tags while
 * allowing screenshots to go live automatically as soon as files are added.
 */
export function hasPublicAsset(publicWebPath: string): boolean {
  if (!publicWebPath || !publicWebPath.startsWith("/")) {
    return false;
  }
  const normalized = path.normalize(publicWebPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path.join(process.cwd(), "public", normalized);
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}
