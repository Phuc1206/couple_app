export const isElectronRuntime = () => typeof window !== "undefined" && window.ipcRenderer !== undefined;
