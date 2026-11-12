// Preload runs in an isolated context. It exposes only these four functions to the window.
const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("tashayun", {
  pickFolder: () => ipcRenderer.invoke("pick-folder"),
  pickPipeline: () => ipcRenderer.invoke("pick-pipeline"),
  preview: (source, dest) => ipcRenderer.invoke("preview", source, dest),
  pipelineOrder: (file) => ipcRenderer.invoke("pipeline-order", file),
});
