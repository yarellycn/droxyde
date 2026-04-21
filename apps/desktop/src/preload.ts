import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electron", {
  version: process.versions.electron,
  notify: (title: string, body: string) => {
    ipcRenderer.send("notify", { title, body });
  },
});
