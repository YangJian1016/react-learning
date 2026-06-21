import { useCounter } from '../context/CounterContext.jsx';

function Header() {
  const { theme, toggleTheme, username, } = useCounter();

  return (
    <header className="card header-card">
      <p className="eyebrow">Context 课</p>
      <div className="header-row">
        <div>
          <h2>共享状态不再靠 props 一层层传</h2>
          <p className="hint">Header 也能直接读到共享主题，并切换它。</p>
        </div>
        <div>
          <h3>欢迎，{username}！</h3>
        </div>
        <button className="primary" type="button" onClick={toggleTheme}>
          切换到 {theme === 'light' ? '深色' : '浅色'}
        </button>
      </div>
    </header>
  );
}

export default Header;
