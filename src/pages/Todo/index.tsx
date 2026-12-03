import { useEffect, useState } from "react";
import { useUserStore } from "../../store/userStore";
// Thay đổi các hàm import từ file service mới
import { ITodo, listenTodos, saveTodosToFirebase } from "../../firebase/todo.service";
import EmojiIcon from "../../components/common/EmojiIcon";
// 🚀 IMPORT CÁC COMPONENT ĐỂ LÀM KÉO THẢ
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

const Todo = () => {
  const currentUser = useUserStore((state) => state.currentUser);

  const [todos, setTodos] = useState<ITodo[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Đồng bộ realtime danh sách mảng từ Firebase về app
  useEffect(() => {
    const unsub = listenTodos((data) => {
      setTodos(data);
      setIsLoading(false);
    });
    return () => unsub();
  }, []);

  const persistTodos = async (updated: ITodo[], error: string) => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      await saveTodosToFirebase(updated);
      setTodos(updated);
      return true;
    } catch (saveError) {
      console.error(error, saveError);
      setErrorMessage(error);
      return false;
    } finally {
      setIsSaving(false);
    }
  };

  // 1. Thao tác THÊM (Chèn việc mới vào đầu mảng)
  const handleAdd = async () => {
    if (!inputValue.trim()) return;

    const newTodo: ITodo = {
      id: crypto.randomUUID(), // Tạo chuỗi ID ngẫu nhiên cho item
      title: inputValue,
      completed: false,
      createdBy: currentUser
    };

    const saved = await persistTodos([newTodo, ...todos], "Không thể thêm kế hoạch. Hãy thử lại.");
    if (saved) setInputValue("");
  };

  // 2. Thao tác TÍCH CHỌN HOÀN THÀNH (Map qua mảng để đổi trạng thái)
  const handleToggle = async (id: string) => {
    const updated = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    await persistTodos(updated, "Không thể cập nhật kế hoạch. Hãy thử lại.");
  };

  // 3. Thao tác XÓA (Filter lọc bỏ item ra khỏi mảng)
  const handleDelete = async (id: string) => {
    const updated = todos.filter((t) => t.id !== id);
    await persistTodos(updated, "Không thể xóa kế hoạch. Hãy thử lại.");
  };

  // 🚀 4. XỬ LÝ SẮP XẾP KHI BUÔNG CHUỘT SAU KHI KÉO THẢ
  const handleOnDragEnd = async (result: DropResult) => {
    if (!result.destination) return; // Nếu kéo ra ngoài vùng cho phép thì hủy bỏ

    const items = Array.from(todos);
    // Bốc phần tử ra khỏi vị trí index cũ
    const [reorderedItem] = items.splice(result.source.index, 1);
    // Thả phần tử vào vị trí index mới
    items.splice(result.destination.index, 0, reorderedItem);

    await persistTodos(items, "Không thể sắp xếp kế hoạch. Hãy thử lại.");
  };

  return (
    <div className="flex min-h-[500px] w-full flex-col overflow-hidden rounded-[32px] border border-white/5 bg-[#12080a]/60 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.8)] backdrop-blur-3xl">
      {/* HEADER TÍNH NĂNG */}
      <div className="flex items-center gap-2 border-b border-white/5 pb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-pink-500/20 text-pink-400">
          <EmojiIcon emoji="🗓️" className="text-base" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white/90">Our Love Plans 📝</h3>
          <p className="text-[11px] text-white/40">Giữ nút sáu chấm để sắp xếp nhé</p>
        </div>
      </div>

      {/* INPUT THÊM CÔNG VIỆC MỚI */}
      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/5 bg-white/5 p-1.5 pl-3 transition-all focus-within:border-pink-500/30">
        <form
          className="flex w-full items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            void handleAdd();
          }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Thêm việc muốn làm cùng nhau..."
            aria-label="Kế hoạch mới"
            autoComplete="off"
            enterKeyHint="done"
            disabled={isSaving}
            className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-white outline-none placeholder:text-white/20"
          />
          <button
            type="submit"
            aria-label="Thêm kế hoạch"
            disabled={!inputValue.trim() || isSaving}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-400/80 text-black shadow-md transition-all hover:bg-pink-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <EmojiIcon emoji="➕" className="text-base" />
          </button>
        </form>
      </div>

      {errorMessage && (
        <p role="alert" className="mt-3 rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs text-red-200">
          {errorMessage}
        </p>
      )}

      {/* 🚀 BODY: BỌC BẰNG CONTEXT VÀ DROPPABLE KÉO THẢ */}
      <DragDropContext onDragEnd={handleOnDragEnd}>
        <Droppable droppableId="love-todos-droppable">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="mt-4 min-h-0 flex-1 scrollbar-none space-y-2.5 overflow-y-auto pr-1"
            >
              {isLoading ? (
                <p role="status" className="py-8 text-center text-[12px] text-white/40">
                  Đang tải kế hoạch...
                </p>
              ) : todos.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center pt-10 text-center">
                  <span className="text-2xl">✨</span>
                  <p className="mt-2 text-[12px] text-white/30">Chưa có kế hoạch nào được tạo.</p>
                </div>
              ) : (
                todos.map((todo, index) => (
                  /* Bọc từng item bằng thẻ Draggable */
                  <Draggable key={todo.id} draggableId={todo.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`flex items-center justify-between rounded-2xl border p-3.5 transition-all duration-200 ${
                          todo.completed
                            ? "border-white/5 bg-white/[0.02] opacity-40"
                            : snapshot.isDragging
                              ? "scale-[1.02] border-pink-500/40 bg-white/10 shadow-2xl" // Hiệu ứng hắt sáng đổi màu nhẹ khi đang giữ chuột kéo
                              : "border-white/5 bg-white/5 shadow-sm hover:border-white/10"
                        }`}
                      >
                        <div className="flex flex-1 items-center gap-3 pr-2">
                          {/* NÚT TAY CẦM KÉO THẢ (Nắm chuột vào biểu tượng này để di chuyển note) */}
                          <div
                            {...provided.dragHandleProps}
                            aria-label={`Kéo để sắp xếp: ${todo.title}`}
                            className="flex h-11 w-11 shrink-0 cursor-grab items-center justify-center text-white/40 hover:text-white/80 active:cursor-grabbing"
                          >
                            <EmojiIcon emoji="🐾" className="text-base" />
                          </div>

                          {/* NÚT TÍCH CHỌN HOÀN THÀNH */}
                          <button
                            onClick={() => handleToggle(todo.id)}
                            type="button"
                            aria-label={`${todo.completed ? "Bỏ đánh dấu" : "Đánh dấu hoàn thành"}: ${todo.title}`}
                            aria-pressed={todo.completed}
                            disabled={isSaving}
                            className={`flex h-11 w-11 shrink-0 items-center justify-center transition-all disabled:cursor-wait ${
                              todo.completed
                                ? "text-pink-300"
                                : "text-white/50 hover:text-white"
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                                todo.completed ? "border-pink-400 bg-pink-400 text-black" : "border-white/30"
                              }`}
                            >
                              {todo.completed && <span aria-hidden="true" className="text-[10px]">💖</span>}
                            </span>
                          </button>

                          {/* NỘI DUNG TEXT VIỆC CẦN LÀM */}
                          <div className="flex flex-col">
                            <span
                              className={`text-[13px] leading-tight font-medium text-white/90 transition-all ${
                                todo.completed ? "text-white/40 line-through" : ""
                              }`}
                            >
                              {todo.title}
                            </span>
                            <span className="mt-0.5 text-[9px] tracking-wider text-white/20 uppercase">
                              By: {todo.createdBy === "Phuc" ? "Phúc ❤️" : "Linh 💖"}
                            </span>
                          </div>
                        </div>

                        {/* NÚT XÓA NOTE */}
                        <button
                          onClick={() => handleDelete(todo.id)}
                          type="button"
                          aria-label={`Xóa kế hoạch: ${todo.title}`}
                          disabled={isSaving}
                          className="flex h-11 w-11 shrink-0 items-center justify-center text-white/40 transition-colors hover:text-red-400/80 disabled:cursor-wait"
                        >
                          <EmojiIcon emoji="🗑️" className="text-base" />
                        </button>
                      </div>
                    )}
                  </Draggable>
                ))
              )}
              {/* Vùng đệm bắt buộc của thư viện để giữ khoảng trống khi nhấc item lên */}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>
    </div>
  );
};

export default Todo;
