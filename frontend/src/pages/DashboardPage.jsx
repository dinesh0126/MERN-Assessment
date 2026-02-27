import { useEffect, useMemo, useState } from "react";
import TaskForm from "../components/tasks/TaskForm";
import TaskList from "../components/tasks/TaskList";
import { useTasks } from "../hooks/useTasks";

export default function DashboardPage({ token, user, onLogout }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [editingTaskId, setEditingTaskId] = useState("");
  const { tasks, loading, error, loadTasks, createTask, updateTask, deleteTask } = useTasks(token);

  const isEditing = useMemo(() => Boolean(editingTaskId), [editingTaskId]);

  useEffect(() => {
    loadTasks();
  }, []);

  async function handleCreateOrUpdate(event) {
    event.preventDefault();
    try {
      if (isEditing) {
        await updateTask(editingTaskId, { title, description });
      } else {
        await createTask({ title, description });
      }
      clearForm();
    } catch {
      // Errors are already captured in useTasks state.
    }
  }

  function beginEdit(task) {
    setEditingTaskId(task._id);
    setTitle(task.title || "");
    setDescription(task.description || "");
  }

  function clearForm() {
    setEditingTaskId("");
    setTitle("");
    setDescription("");
  }

  return (
    <div className="layout">
      <header className="card row-between">
        <div>
          <h1>Task Dashboard</h1>
          <p className="subtle">
            Signed in as {user?.name || "User"} ({user?.email || "unknown"})
          </p>
        </div>
        <button className="danger" type="button" onClick={onLogout}>
          Logout
        </button>
      </header>

      <TaskForm
        title={title}
        description={description}
        isEditing={isEditing}
        onTitleChange={setTitle}
        onDescriptionChange={setDescription}
        onSubmit={handleCreateOrUpdate}
        onCancelEdit={clearForm}
        onRefresh={loadTasks}
      />

      <TaskList tasks={tasks} loading={loading} onEdit={beginEdit} onDelete={deleteTask} />
      {error && <p className="error">{error}</p>}
    </div>
  );
}
