// TodoItem 是“展示型组件”：
// 通过 props 接收数据和事件，不自己持有状态。
function TodoItem({ title, done, onToggle, onRemove, priority }) {
  // 把后端/存储里的英文优先级映射为中文展示文案。
  const priorityLabelMap = {
    low: '低',
    medium: '中',
    high: '高',
  };

  return (
    <article className="member-card">
      <label className="todo-check">
        {/* checked 由父组件状态决定；onChange 通知父组件切换完成状态 */}
        <input type="checkbox" checked={done} onChange={onToggle} />
        {/* 完成后加 done 类名做删除线样式 */}
        <span className={done ? 'todo-title done' : 'todo-title'}>{title}</span>
      </label>
      {/* 动态类名让不同优先级显示不同颜色 */}
      <span className={`priority-badge priority-${priority.toLowerCase()}`}>
        {priorityLabelMap[priority.toLowerCase()]}
      </span>
      <button className="danger" onClick={onRemove}>
        删除
      </button>
    </article>
  );
}

export default TodoItem;
