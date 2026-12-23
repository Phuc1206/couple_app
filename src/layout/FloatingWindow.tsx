import { Outlet } from "react-router-dom";
import BottomNav from "../components/common/BottomNav";

export default function FloatingWindow() {
  return (
    <div className={`app-pastel-shell relative min-h-dvh w-full overflow-x-hidden text-stone-800`}>
      <div className="app-titlebar drag bg-black/0.01 absolute right-0 left-0 z-50 flex h-12 items-center justify-between px-4">
        <div className="pointer-events-auto h-full w-20" />
        <span className="font-serif text-sm font-medium tracking-[2px] text-stone-600 select-none">Nhà của Phúc & Linh</span>
        <div className="w-20" />
      </div>

      <div className="pointer-events-none absolute inset-0 opacity-30 bg-[repeating-linear-gradient(0deg,transparent,transparent_31px,#dbcaba_32px)]" />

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
