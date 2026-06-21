import { useCounter } from '../context/CounterContext.jsx';

function Board() {
  const { count, theme } = useCounter();

  return (
    <section className="card board-card">
      <h2>板块区域</h2>
      <div className="board-grid">
        <div className="board-tile">
          <strong>计数器</strong>
          <span>{count}</span>
        </div>
        <div className="board-tile">
          <strong>主题</strong>
          <span>{theme}</span>
        </div>
        <div className="board-tile">
          <strong>数据来源</strong>
          <span>Context</span>
        </div>
      </div>
    </section>
  );
}

export default Board;
