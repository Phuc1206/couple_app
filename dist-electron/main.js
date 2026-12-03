import { ipcMain as f, Notification as a, app as t, nativeTheme as u, BrowserWindow as c, Tray as m, Menu as g } from "electron";
import { fileURLToPath as T, pathToFileURL as v } from "node:url";
import o from "node:path";
const p = o.dirname(T(import.meta.url));
process.env.APP_ROOT = o.join(p, "..");
const r = process.env.VITE_DEV_SERVER_URL, E = o.join(process.env.APP_ROOT, "dist-electron"), d = o.join(process.env.APP_ROOT, "dist");
process.env.VITE_PUBLIC = r ? o.join(process.env.APP_ROOT, "public") : d;
let e = null, i = null, l = !1;
function h() {
  if (e = new c({
    width: 380,
    height: 720,
    minWidth: 340,
    minHeight: 600,
    transparent: !0,
    frame: !1,
    hasShadow: !1,
    vibrancy: "sidebar",
    visualEffectState: "active",
    titleBarStyle: "hiddenInset",
    trafficLightPosition: {
      x: 16,
      y: 16
    },
    backgroundColor: "#00000000",
    icon: o.join(process.env.VITE_PUBLIC, "love-letter.png"),
    webPreferences: {
      preload: o.join(p, "preload.mjs"),
      contextIsolation: !0,
      nodeIntegration: !1
    }
  }), r)
    e.webContents.openDevTools(), e.loadURL(r);
  else {
    const n = v(o.join(d, "index.html")).href;
    e.loadURL(n);
  }
  e.webContents.on("did-finish-load", () => {
    e == null || e.webContents.send("main-process-message", (/* @__PURE__ */ new Date()).toLocaleString());
  }), e.on("close", (n) => {
    l || (n.preventDefault(), e == null || e.hide());
  }), e.on("closed", () => {
    e = null;
  });
}
function I() {
  const n = o.join(process.env.VITE_PUBLIC, "emoji.png");
  i = new m(n);
  const s = g.buildFromTemplate([
    {
      label: "Mở Không Gian Đôi ❤️",
      click: () => {
        e == null || e.show();
      }
    },
    { type: "separator" },
    {
      label: "Thoát Hẳn Ứng Dụng",
      click: () => {
        l = !0, t.quit();
      }
    }
  ]);
  i.setToolTip("Không gian tình yêu bất tận ✨"), i.setContextMenu(s), i.on("double-click", () => {
    e == null || e.show();
  });
}
f.on("push-love-notification", (n, s) => {
  a.isSupported() && new a({
    title: "Cục cưng nhắn gửi 💖",
    icon: o.join(process.env.VITE_PUBLIC, "love-letter.png"),
    body: s,
    silent: !1
  }).show();
});
t.whenReady().then(() => {
  u.themeSource = "dark", t.setLoginItemSettings({
    openAtLogin: !0
  });
  const n = o.join(process.env.VITE_PUBLIC, "love-letter.png");
  process.platform === "darwin" && t.dock.setIcon(n), h(), I();
});
t.on("window-all-closed", () => {
  process.platform;
});
t.on("activate", () => {
  c.getAllWindows().length === 0 ? h() : e == null || e.show();
});
t.on("before-quit", () => {
  l = !0;
});
export {
  E as MAIN_DIST,
  d as RENDERER_DIST,
  r as VITE_DEV_SERVER_URL
};
