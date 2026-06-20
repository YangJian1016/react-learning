import { useEffect, useMemo, useState } from 'react';
import { getTodoApiMode, getTodos } from '../services/todoApi.js';

// StatsPage 是第二个路由页面：
// 本节升级为“真实读取 API 并做统计”。
function StatsPage() {
  // apiMode：用于告诉学习者当前连接的是 mock 还是 real。
  const apiMode = getTodoApiMode();

  // 页面数据与请求状态。
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatedAt, setUpdatedAt] = useState('');
  // retryCount：记录用户手动重试了多少次。
  const [retryCount, setRetryCount] = useState(0);

  async function loadStats() {
    setLoading(true);
    setError('');

    try {
      const list = await getTodos();
      setTodos(list);
      setUpdatedAt(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || '统计加载失败');
    } finally {
      setLoading(false);
    }
  }

  // 点击“重试”时触发：累计次数并重新拉取统计。
  async function handleRetry() {
    setRetryCount((prev) => prev + 1);
    await loadStats();
  }

  // 进入统计页时加载一次数据。
  useEffect(() => {
    loadStats();
  }, []);

  // 派生统计：总数、进行中、已完成、高优先级。
  const stats = useMemo(() => {
    const total = todos.length;
    const done = todos.filter((todo) => todo.done).length;
    const high = todos.filter((todo) => todo.priority === 'high').length;

    return {
      total,
      active: total - done,
      done,
      high,
    };
  }, [todos]);

  return (
    <section className="card page-panel">
      <h2>统计页</h2>
      <p className="hint">当前数据源模式：{apiMode === 'real' ? '真实 API' : '本地 Mock API'}</p>
      <p className="hint">本页重点：同一个服务层，在不同路由页复用。</p>

      <div className="toolbar">
        <button className="primary" type="button" onClick={loadStats} disabled={loading}>
          刷新统计
        </button>
        {error ? (
          <button className="danger" type="button" onClick={handleRetry} disabled={loading}>
            失败重试
          </button>
        ) : null}
      </div>

      {loading ? <p className="hint">统计加载中...</p> : null}
      {error ? <p className="hint">错误：{error}</p> : null}
      {retryCount > 0 ? <p className="hint">已重试：{retryCount} 次</p> : null}

      <div className="stats-grid">
        <div className="stats-box">
          <strong>总任务</strong>
          <span>{stats.total}</span>
        </div>
        <div className="stats-box">
          <strong>进行中</strong>
          <span>{stats.active}</span>
        </div>
        <div className="stats-box">
          <strong>已完成</strong>
          <span>{stats.done}</span>
        </div>
        <div className="stats-box">
          <strong>高优先级</strong>
          <span>{stats.high}</span>
        </div>
      </div>

      <p className="hint">最近刷新时间：{updatedAt || '-'}</p>
    </section>
  );
}

export default StatsPage;
