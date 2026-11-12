import { app, BrowserWindow, dialog, ipcMain } from "electron";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { previewMirror } from "../src/preview.js";
import { describePipeline } from "../src/pipeline-file.js";

const here = dirname(fileURLToPath(import.meta.url));
// Compiled to dist-electron/electron/main.js, so the project root is two levels up.
const root = join(here, "..", "..");

function createWindow(): void {
  const win = new BrowserWindow({
    width: 980,
    height: 720,
    title: "Tashayun",
    webPreferences: {
      preload: join(root, "electron", "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });
  win.removeMenu();
  void win.loadFile(join(root, "renderer", "index.html"));
}

// Every handler returns { ok: true, ... } or { ok: false, error } so the window can show plain messages.
function wrap<T>(fn: () => T): { ok: true; value: T } | { ok: false; error: string } {
  try {
    return { ok: true, value: fn() };
  } catch (e) {
    return { ok: false, error: (e as Error).message };
  }
}

ipcMain.handle("pick-folder", async () => {
  const r = await dialog.showOpenDialog({ properties: ["openDirectory"] });
  return r.canceled || r.filePaths.length === 0 ? null : r.filePaths[0];
});

ipcMain.handle("pick-pipeline", async () => {
  const r = await dialog.showOpenDialog({
    properties: ["openFile"],
    filters: [{ name: "Pipeline file", extensions: ["json"] }],
  });
  return r.canceled || r.filePaths.length === 0 ? null : r.filePaths[0];
});

ipcMain.handle("preview", (_event, source: string, dest: string) => wrap(() => previewMirror(source, dest)));

ipcMain.handle("pipeline-order", (_event, file: string) => wrap(() => describePipeline(file)));

void app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
