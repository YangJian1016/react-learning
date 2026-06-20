import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css';

// 把 React 应用挂载到 index.html 里的 <div id="root">
// WPF 类比：App.xaml 启动后加载 MainWindow
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
