import { describe, it, expect } from "vitest";
import { mkdtempSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { previewMirror } from "../src/preview.js";
import { describePipeline } from "../src/pipeline-file.js";

function tempDir(): string {
  return mkdtempSync(join(tmpdir(), "tashayun-"));
}

describe("previewMirror", () => {
  it("lists what a mirror would copy and delete, and changes nothing", () => {
    const src = tempDir();
    const dst = tempDir();
    try {
      writeFileSync(join(src, "new.txt"), "hello");
      writeFileSync(join(dst, "old.txt"), "bye");
      const plan = previewMirror(src, dst);
      expect(plan.copy).toEqual(["new.txt"]);
      expect(plan.delete).toEqual(["old.txt"]);
      expect(existsSync(join(dst, "old.txt"))).toBe(true);
      expect(existsSync(join(dst, "new.txt"))).toBe(false);
    } finally {
      rmSync(src, { recursive: true, force: true });
      rmSync(dst, { recursive: true, force: true });
    }
  });

  it("asks for both folders and rejects identical ones", () => {
    expect(() => previewMirror("", "/tmp")).toThrow("source");
    expect(() => previewMirror("/tmp", "")).toThrow("destination");
    expect(() => previewMirror("/tmp", "/tmp")).toThrow("same folder");
  });
});

describe("describePipeline", () => {
  it("returns steps in run order with their types", () => {
    const dir = tempDir();
    try {
      const file = join(dir, "p.json");
      writeFileSync(
        file,
        JSON.stringify({ steps: [{ id: "b", type: "s3", after: ["a"] }, { id: "a", type: "mirror" }] }),
      );
      expect(describePipeline(file)).toEqual([
        { position: 1, id: "a", type: "mirror" },
        { position: 2, id: "b", type: "s3" },
      ]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("rejects a file without a steps list", () => {
    const dir = tempDir();
    try {
      const file = join(dir, "p.json");
      writeFileSync(file, "{}");
      expect(() => describePipeline(file)).toThrow("steps");
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
});
