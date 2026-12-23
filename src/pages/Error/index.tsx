import { Link } from "react-router-dom";

export default function ErrorPage() {
  return (
    <main className="flex min-h-[60dvh] flex-col items-center justify-center px-6 text-center text-stone-800">
      <p className="text-sm font-semibold tracking-[0.3em] text-rose-700">404</p>
      <h1 className="mt-2 text-2xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-2 max-w-sm text-sm text-stone-600">Có thể đường dẫn không còn hoạt động hoặc đã được thay đổi.</p>
      <Link to="/" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-pink-400 px-5 font-semibold text-black hover:bg-pink-300">
        Về trang chủ
      </Link>
    </main>
  );
}
