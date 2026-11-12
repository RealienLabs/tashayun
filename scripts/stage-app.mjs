// Prepares app-stage/: a small, clean copy of the GUI for electron-builder to package.
// Done this way so the project's own package.json is left exactly as it is.
import { cpSync, mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from "node:fs";

const root = JSON.parse(readFileSync("package.json", "utf8"));
const electronVersion = JSON.parse(readFileSync("node_modules/electron/package.json", "utf8")).version;

if (existsSync("app-stage")) rmSync("app-stage", { recursive: true, force: true });
mkdirSync("app-stage", { recursive: true });

cpSync("dist-electron", "app-stage/dist-electron", { recursive: true });
mkdirSync("app-stage/electron", { recursive: true });
cpSync("electron/preload.cjs", "app-stage/electron/preload.cjs");
cpSync("renderer", "app-stage/renderer", { recursive: true });

writeFileSync(
  "app-stage/package.json",
  JSON.stringify(
    {
      name: root.name,
      version: root.version,
      description: root.description,
      author: root.author,
      license: root.license,
      homepage: root.homepage,
      type: "module",
      main: "dist-electron/electron/main.js",
      devDependencies: { electron: electronVersion },
    },
    null,
    2,
  ) + "\n",
);

cpSync("electron-builder.yml", "app-stage/electron-builder.yml");
console.log("Staged app-stage/ for Electron " + electronVersion);
