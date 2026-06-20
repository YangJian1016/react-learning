import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './index.css';

// 把 React 应用挂载到 index.html 里的 <div id="root">
// WPF 类比：App.xaml 启动后加载 MainWindow
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter 提供路由上下文：
        没有它，App 里的 Route/NavLink/Navigate 都无法工作。 */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
