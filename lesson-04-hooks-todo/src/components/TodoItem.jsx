function TodoItem({ title, done, onToggle, onRemove, priority }) {

    const priorityLabelMap = {
      low: '低',
      medium: '中',
      high: '高',
    };
  return (  
    <article className="member-card">
      <label className="todo-check">
        <input type="checkbox" checked={done} onChange={onToggle} />
        <span className={done ? 'todo-title done' : 'todo-title'}>{title}</span>
        <span className={`priority-badge priority-${priority.toLowerCase()}`}>{priorityLabelMap[priority.toLowerCase()]}</span>
      </label>

      <button className="danger" onClick={onRemove}>
        删除
      </button>
      
    </article>
  );
}

export default TodoItem;
