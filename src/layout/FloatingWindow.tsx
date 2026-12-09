import { Outlet } from "react-router-dom";
import BottomNav from "../components/common/BottomNav";
import { isElectronRuntime } from "../utils/platform";

export default function FloatingWindow() {
  const isElectron = isElectronRuntime();

  return (
    <div className={`${isElectron ? "" : "app-pastel-shell"} relative min-h-dvh w-full overflow-x-hidden text-white`}>
      <div className="app-titlebar drag bg-black/0.01 absolute right-0 left-0 z-50 flex h-12 items-center justify-between px-4">
        <div className="pointer-events-auto h-full w-20" />
        <span className="font-sans text-[11px] font-medium tracking-[2px] text-white/30 select-none">MY LOVE</span>
        <div className="w-20" />
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_4%,rgba(246,175,209,0.16),transparent_34%),radial-gradient(circle_at_90%_30%,rgba(190,176,255,0.12),transparent_38%)]" />

      <main className="app-main relative z-10 min-h-dvh px-4 pb-28 sm:px-5 sm:pb-32">
        <div className="mx-auto flex min-h-full w-full max-w-[720px] flex-col">
          <Outlet />
        </div>
      </main>

      <div className="app-bottom-nav no-drag pointer-events-none fixed right-0 left-0 z-50 flex justify-center px-3">
        <div className="pointer-events-auto w-full max-w-[420px]">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}
