import { scan, mirrorPlan, type Plan } from "./compare.js";

// Dry-run preview of a mirror from source to dest. Changes nothing on disk.
export function previewMirror(source: string, dest: string): Plan {
  if (!source) throw new Error("Choose a source folder first");
  if (!dest) throw new Error("Choose a destination folder first");
  if (source === dest) throw new Error("Source and destination are the same folder");
  return mirrorPlan(scan(source), scan(dest));
}
