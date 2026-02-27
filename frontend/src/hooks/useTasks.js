import { useState } from "react";
import { taskApi } from "../services/api";

export function useTasks(token) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadTasks() {
    setError("");
    setLoading(true);
    try {
      const list = await taskApi.list(token);
      setTasks(list);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function createTask(payload) {
    setError("");
    try {
      await taskApi.create(token, payload);
      await loadTasks();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function updateTask(id, payload) {
    setError("");
    try {
      await taskApi.update(token, id, payload);
      await loadTasks();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  async function deleteTask(id) {
    setError("");
    try {
      await taskApi.remove(token, id);
      await loadTasks();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }

  return { tasks, loading, error, loadTasks, createTask, updateTask, deleteTask };
}
