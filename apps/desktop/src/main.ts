import { app, BrowserWindow } from "electron";
import { is } from "@electron-toolkit/utils";
import { join } from "path";

function createWindow(): void {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: "Droxyde",
    webPreferences: {
      preload: join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  if (is.dev) {
    // Dev : ton frontend Next.js tourne déjà sur 3000
    win.loadURL("http://localhost:3000");
    win.webContents.openDevTools(); // optionnel
  } else {
    // Prod : Next.js est buildé et servi en interne
    win.loadURL("http://localhost:3000"); // à remplacer plus tard par startServer
  }
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
