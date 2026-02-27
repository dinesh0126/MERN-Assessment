export default function TaskForm({
  title,
  description,
  isEditing,
  onTitleChange,
  onDescriptionChange,
  onSubmit,
  onCancelEdit,
  onRefresh,
}) {
  return (
    <section className="card">
      <h2>{isEditing ? "Edit Task" : "Create Task"}</h2>
      <form onSubmit={onSubmit}>
        <label>
          Title
          <input value={title} onChange={(event) => onTitleChange(event.target.value)} required minLength={1} />
        </label>
        <label>
          Description
          <textarea value={description} onChange={(event) => onDescriptionChange(event.target.value)} rows={3} />
        </label>
        <div className="row">
          <button type="submit">{isEditing ? "Update Task" : "Create Task"}</button>
          {isEditing && (
            <button type="button" className="secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          )}
          <button type="button" className="secondary" onClick={onRefresh}>
            Refresh
          </button>
        </div>
      </form>
    </section>
  );
}
