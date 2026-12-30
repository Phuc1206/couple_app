import { useEffect, useState } from "react";
import { useUserStore } from "../../store/userStore";
// Thay đổi các hàm import từ file service mới
import { ITodo, addTodo, planTodoDate, deleteTodo, listenTodos, reorderTodos, toggleTodo } from "../../firebase/todo.service";
import AppIcon from "../../components/common/AppIcon";
// 🚀 IMPORT CÁC COMPONENT ĐỂ LÀM KÉO THẢ
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

const Todo = () => {
  const currentUser = useUserStore((state) => state.currentUser);

  const [todos, setTodos] = useState<ITodo[]>([]);
  const [plannedDate, setPlannedDate] = useState("");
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

  const persistTodos = async (action: () => Promise<void>, error: string) => {
    setIsSaving(true);
    setErrorMessage(null);

    try {
      await action();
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
      createdAt: new Date().toISOString(),
      plannedDate: plannedDate || null,
      createdBy: currentUser
    };

    const saved = await persistTodos(() => addTodo(newTodo), "Không thể thêm kế hoạch. Hãy thử lại.");
    if (saved) {
      setInputValue("");
      setPlannedDate("");
    }
  };

  // 2. Thao tác TÍCH CHỌN HOÀN THÀNH (Map qua mảng để đổi trạng thái)
  const handleToggle = async (id: string, completed: boolean) => {
    await persistTodos(() => toggleTodo(id, completed), "Không thể cập nhật kế hoạch. Hãy thử lại.");
  };

  // 3. Thao tác XÓA (Filter lọc bỏ item ra khỏi mảng)
  const handleDelete = async (id: string) => {
    await persistTodos(() => deleteTodo(id), "Không thể xóa kế hoạch. Hãy thử lại.");
  };

  // 🚀 4. XỬ LÝ SẮP XẾP KHI BUÔNG CHUỘT SAU KHI KÉO THẢ
  const handleOnDragEnd = async (result: DropResult) => {
    if (!result.destination || result.destination.droppableId !== "Chưa hẹn ngày") return;
    const items = [...undated];
    const source = items.findIndex((todo) => todo.id === result.draggableId);
    if (source < 0) return;
    const [moved] = items.splice(source, 1);
    items.splice(result.destination.index, 0, moved);

    await persistTodos(() => reorderTodos(items.map((item) => item.id)), "Không thể sắp xếp kế hoạch. Hãy thử lại.");
  };

  const undated = todos.filter((todo) => !todo.completed && !todo.plannedDate);
  const groups = [
    { title: "Sắp tới", items: todos.filter((todo) => !todo.completed && todo.plannedDate)
      .sort((a, b) => a.plannedDate!.localeCompare(b.plannedDate!)) },
    { title: "Chưa hẹn ngày", items: undated },
    { title: "Đã hoàn thành", items: todos.filter((todo) => todo.completed) }
  ];

  return (
    <div className="app-pastel-page flex min-h-[500px] w-full flex-col overflow-hidden rounded-[32px] p-5 backdrop-blur-3xl">
      {/* HEADER TÍNH NĂNG */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-pink-500/20 text-rose-700">
          <AppIcon name="calendar" className="text-base" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-stone-800">Kế hoạch của chúng mình</h3>
          <p className="text-[11px] text-stone-500">Kế hoạch có ngày hẹn được xếp theo ngày gần nhất.</p>
        </div>
      </div>

      {/* INPUT THÊM CÔNG VIỆC MỚI */}
      <div className="mt-4 flex items-center gap-2 rounded-2xl border border-stone-200 bg-white/5 p-1.5 pl-3 transition-all focus-within:border-pink-500/30">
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
            className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-stone-800 outline-none placeholder:text-stone-400"
          />
          <button
            type="submit"
            aria-label="Thêm kế hoạch"
            disabled={!inputValue.trim() || isSaving}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-pink-400/80 text-black shadow-md transition-all hover:bg-pink-400 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <AppIcon name="plus" className="text-base" />
          </button>
        </form>
      </div>

      <label className="mt-2 flex items-center gap-2 text-xs text-stone-600">
        Ngày dự định (tùy chọn)
        <input type="date" value={plannedDate} disabled={isSaving} onChange={(event) => setPlannedDate(event.target.value)} className="rounded-lg border border-stone-300 p-2" />
      </label>

      {errorMessage && (
        <p role="alert" className="mt-3 rounded-xl border border-red-400/20 bg-red-500/10 px-3 py-2 text-xs text-red-700">
          {errorMessage}
        </p>
      )}

      {/* 🚀 BODY: BỌC BẰNG CONTEXT VÀ DROPPABLE KÉO THẢ */}
      <DragDropContext onDragEnd={handleOnDragEnd}>
              {isLoading ? (
                <p role="status" className="py-8 text-center text-[12px] text-stone-500">
                  Đang tải kế hoạch...
                </p>
              ) : todos.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center pt-10 text-center">
                  <AppIcon name="sparkles" className="text-2xl text-rose-700" />
                  <p className="mt-2 text-[12px] text-stone-500">Chưa có kế hoạch nào được tạo.</p>
                </div>
              ) : null}

        {groups.filter((group) => group.items.length > 0).map((group) => (
        <Droppable key={group.title} droppableId={group.title} isDropDisabled={group.items !== undated}>
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="mt-4 min-h-0 flex-1 scrollbar-none space-y-2.5 overflow-y-auto pr-1"
            >
              <h2 className="text-sm font-semibold text-rose-800">{group.title}</h2>
              {group.items.map((todo, index) => (
                  /* Bọc từng item bằng thẻ Draggable */
                  <Draggable key={todo.id} draggableId={todo.id} index={index} isDragDisabled={group.items !== undated || isSaving}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`flex items-center justify-between rounded-2xl border p-3.5 transition-all duration-200 ${
                          todo.completed
                            ? "border-stone-200 bg-white/[0.02] opacity-40"
                            : snapshot.isDragging
                              ? "scale-[1.02] border-pink-500/40 bg-white/10 shadow-2xl" // Hiệu ứng hắt sáng đổi màu nhẹ khi đang giữ chuột kéo
                              : "border-stone-200 bg-white/5 shadow-sm hover:border-stone-200"
                        }`}
                      >
                        <div className="flex flex-1 items-center gap-3 pr-2">
                          {/* NÚT TAY CẦM KÉO THẢ (Nắm chuột vào biểu tượng này để di chuyển note) */}
                          {group.items === undated && <div
                            {...provided.dragHandleProps}
                            aria-label={`Kéo để sắp xếp: ${todo.title}`}
                            className="flex h-11 w-11 shrink-0 cursor-grab items-center justify-center text-stone-500 hover:text-stone-700 active:cursor-grabbing"
                          >
                            <AppIcon name="grip" className="text-base" />
                          </div>}

                          {/* NÚT TÍCH CHỌN HOÀN THÀNH */}
                          <button
                            onClick={() => handleToggle(todo.id, !todo.completed)}
                            type="button"
                            aria-label={`${todo.completed ? "Bỏ đánh dấu" : "Đánh dấu hoàn thành"}: ${todo.title}`}
                            aria-pressed={todo.completed}
                            disabled={isSaving}
                            className={`flex h-11 w-11 shrink-0 items-center justify-center transition-all disabled:cursor-wait ${
                              todo.completed
                                ? "text-rose-700"
                                : "text-stone-600 hover:text-stone-800"
                            }`}
                          >
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-md border ${
                                todo.completed ? "border-pink-400 bg-pink-400 text-black" : "border-white/30"
                              }`}
                            >
                              {todo.completed && <AppIcon name="check" className="text-xs" />}
                            </span>
                          </button>

                          {/* NỘI DUNG TEXT VIỆC CẦN LÀM */}
                          <div className="flex flex-col">
                            <span
                              className={`text-[13px] leading-tight font-medium text-stone-800 transition-all ${
                                todo.completed ? "text-stone-500 line-through" : ""
                              }`}
                            >
                              {todo.title}
                            </span>
                            <span className="mt-0.5 text-[9px] tracking-wider text-stone-400 uppercase">
                              Tạo bởi {todo.createdBy === "Phuc" ? "Phúc" : "Linh"}
                            </span>
                            {todo.completed ? todo.plannedDate && <small>Ngày hẹn: {todo.plannedDate.split("-").reverse().join("/")}</small> : (
                              <input type="date" aria-label={`Ngày dự định cho ${todo.title}`} value={todo.plannedDate ?? ""} disabled={isSaving}
                                onChange={(event) => { const date = event.target.value; void persistTodos(() => planTodoDate(todo.id, date), "Không lưu được ngày hẹn."); }}
                                className="mt-1 w-full min-w-0 rounded border border-stone-200 p-1 text-xs" />
                            )}
                          </div>
                        </div>

                        {/* NÚT XÓA NOTE */}
                        <button
                          onClick={() => handleDelete(todo.id)}
                          type="button"
                          aria-label={`Xóa kế hoạch: ${todo.title}`}
                          disabled={isSaving}
                          className="flex h-11 w-11 shrink-0 items-center justify-center text-stone-500 transition-colors hover:text-red-700 disabled:cursor-wait"
                        >
                          <AppIcon name="trash" className="text-base" />
                        </button>
                      </div>
                    )}
                  </Draggable>
                ))}
              {/* Vùng đệm bắt buộc của thư viện để giữ khoảng trống khi nhấc item lên */}
              {provided.placeholder}
            </div>
          )}
        </Droppable>))}
      </DragDropContext>
    </div>
  );
};

export default Todo;
