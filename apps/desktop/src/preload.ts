import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("electron", {
  version: process.versions.electron,
  notify: (title: string, body: string) => {
    ipcRenderer.send("notify", { title, body });
  },

  joinServer: (serverId: string) => {
    ipcRenderer.send("join-server", serverId);
  },

  onNavigate: (callback: (path: string) => void) => {
    ipcRenderer.on("navigate", (_event, path) => {
      callback(path);
    });
  },
});
