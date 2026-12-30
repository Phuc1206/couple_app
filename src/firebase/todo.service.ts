import { db } from "./config";
import { doc, onSnapshot, runTransaction } from "firebase/firestore";

export interface ITodo {
  id: string;
  title: string;
  completed: boolean;
  createdBy: "Phuc" | "Linh";
  createdAt?: string;
  plannedDate?: string | null;
  completedAt?: string | null;
}

const todoDocRef = doc(db, "app_data", "shared_todos");
const readTodos = (data: { list?: ITodo[] } | undefined): ITodo[] => data?.list ?? [];

export const listenTodos = (callback: (todos: ITodo[]) => void) =>
  onSnapshot(todoDocRef, (snapshot) => callback(readTodos(snapshot.data())));

const changeTodos = async (change: (current: ITodo[]) => ITodo[]) => {
  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(todoDocRef);
    const next = change(readTodos(snapshot.data()));
    transaction.set(todoDocRef, { list: next }, { merge: true });
  });
};

export const addTodo = (todo: ITodo) =>
  changeTodos((current) => current.some((item) => item.id === todo.id) ? current : [todo, ...current]);

export const toggleTodo = (id: string, completed: boolean) =>
  changeTodos((current) => current.map((todo) => todo.id === id
    ? { ...todo, completed, completedAt: completed ? (todo.completed ? todo.completedAt : new Date().toISOString()) : null }
    : todo));

export const deleteTodo = (id: string) =>
  changeTodos((current) => current.filter((todo) => todo.id !== id));

export const reorderTodos = (orderedIds: string[]) =>
  changeTodos((current) => {
    const positions = new Map(orderedIds.map((id, index) => [id, index]));
    const known = current.filter((todo) => positions.has(todo.id))
      .sort((a, b) => (positions.get(a.id) ?? 0) - (positions.get(b.id) ?? 0));
    const unseen = current.filter((todo) => !positions.has(todo.id));
    return [...unseen, ...known];
  });

export const planTodoDate = (id: string, plannedDate: string) =>
  changeTodos((current) => current.map((todo) => todo.id === id ? { ...todo, plannedDate: plannedDate || null } : todo));
