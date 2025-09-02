import { contextBridge, ipcRenderer } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// Custom APIs for renderer
const api = {
  ipcRenderer: {
    send: (channel: string, ...args: any[]) => {
      const validChannels = ['new-chat', 'save-chat', 'open-settings', 'clear-chat'];
      if (validChannels.includes(channel)) {
        ipcRenderer.send(channel, ...args);
      }
    },
    on: (channel: string, callback: (...args: any[]) => void) => {
      const validChannels = ['new-chat', 'save-chat', 'open-settings', 'clear-chat', 'switch-mode'];
      if (validChannels.includes(channel)) {
        ipcRenderer.on(channel, (_event, ...args) => callback(...args));
        return () => {
          ipcRenderer.removeAllListeners(channel);
        };
      }
      return () => {};
    },
    once: (channel: string, callback: (...args: any[]) => void) => {
      const validChannels = ['new-chat', 'save-chat', 'open-settings', 'clear-chat', 'switch-mode'];
      if (validChannels.includes(channel)) {
        ipcRenderer.once(channel, (_event, ...args) => callback(...args));
      }
    }
  }
}

// Use `contextBridge` APIs to expose Electron APIs to
// renderer only if context isolation is enabled, otherwise
// just add to the DOM global.
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
