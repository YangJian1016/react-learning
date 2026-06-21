import { useMemo, useState } from 'react';
import { CounterProvider, useCounter } from './context/CounterContext.jsx';
import Header from './components/Header.jsx';
import Board from './components/Board.jsx';
import ControlPanel from './components/ControlPanel.jsx';
import DeepCounterButton from './components/deep/DeepCounterButton.jsx';
import './App.css';

function DemoShell() {
  const { count, theme, increment, decrement, reset } = useCounter();

  const statusText = useMemo(() => {
    if (count === 0) return '当前还没有开始';
    if (count < 5) return '节奏刚刚起步';
    return '已经进入熟练区';
  }, [count]);

  return (
    <main className={`app-shell theme-${theme}`}>
      <Header />
      <section className="card hero-card">
        <h1>第 6 课：Context + 共享状态</h1>
        <p className="hint">这一课专门练：Context、Provider、useContext、共享状态。</p>
        <div className="stats-row">
          <span>计数：{count}</span>
          <span>主题：{theme === 'light' ? '浅色' : '深色'}</span>
          <span>状态：{statusText}</span>
        </div>
      </section>

      <Board />

      <section className="card">
        <h2>控制区</h2>
        <p className="hint">这些操作函数来自 Context，不需要一层层 props 往下传。</p>
        <ControlPanel onIncrement={increment} onDecrement={decrement} onReset={reset} />
      </section>

      <section className="card">
        <h2>深层组件演示</h2>
        <p className="hint">下面这个按钮在很深的子组件里，但它仍然可以直接读取 Context 并修改共享状态。</p>
        <DeepCounterButton />
      </section>
    </main>
  );
}

function App() {
  const [count, setCount] = useState(0);
  const [theme, setTheme] = useState('light');
  const [username, setUsername] = useState('游客');

  const value = {
    count,
    theme,
    username,
    increment: () => setCount((prev) => prev + 1),
    decrement: () => setCount((prev) => prev - 1),
    reset: () => setCount(0),
    toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    // 统一在源头做兜底，避免被设置为空字符串。
    updateUsername: (newName) => {
      const next = String(newName || '').trim();
      setUsername(next || '游客');
    },
  };

  return (
    <CounterProvider value={value}>
      <DemoShell />
    </CounterProvider>
  );
}

export default App;
