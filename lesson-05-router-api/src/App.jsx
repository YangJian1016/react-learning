import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import TodosPage from './pages/TodosPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import './App.css';

// App 是第 5 课的路由壳组件：
// 1) 顶部导航；2) 根据 URL 渲染不同页面。
function App() {
  return (
    <main className="app-shell">
      <header className="card header-card">
        <h1>第 5 课：Router + API</h1>
        <p className="hint">把单页 Todo 升级成多页面应用，并接入 API 思维。</p>

        {/* NavLink 会自动感知当前路由，方便做“激活态”样式 */}
        <nav className="page-nav" aria-label="主导航">
          <NavLink to="/todos" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            任务页
          </NavLink>
          <NavLink to="/stats" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            统计页
          </NavLink>
        </nav>
      </header>

      {/* Routes 像“路由开关”：匹配到哪个 path 就渲染哪个页面 */}
      <Routes>
        {/* 访问根路径时重定向到 /todos，replace 表示不保留这次跳转历史 */}
        <Route path="/" element={<Navigate to="/todos" replace />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </main>
  );
}

export default App;
