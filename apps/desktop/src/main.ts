import { app, BrowserWindow, ipcMain, Notification } from "electron";
import { is } from "@electron-toolkit/utils";
import { join } from "path";

let win: BrowserWindow;

function createWindow(): void {
  win = new BrowserWindow({
    width: 1280,
    height: 800,
    title: "Droxyde",
    icon: join(__dirname, "../../resources/icon.ico"),
    webPreferences: {
      preload: join(__dirname, "preload.js"),
      contextIsolation: true,
    },
  });

  if (is.dev) {
    win.loadURL("http://localhost:3000");
    win.webContents.openDevTools();
  } else {
    win.loadURL("https://droxyde.feat-tech.fr");
  }
}

ipcMain.on(
  "notify",
  (_event, { title, body }: { title: string; body: string }) => {
    if (Notification.isSupported()) {
      new Notification({ title, body }).show();
    }
  },
);

ipcMain.on("join-server", (event, serverId) => {
  if (!win || win.isDestroyed()) return;

  win.webContents.send("navigate", `/server/${serverId}`);
});

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
