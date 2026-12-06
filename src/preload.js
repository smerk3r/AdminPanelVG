const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("vgDesktop", {
  getVersion: () => ipcRenderer.invoke("app:version")
});