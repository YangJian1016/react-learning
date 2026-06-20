import Greeting from './components/Greeting.jsx';
import './App.css';

// App 是根组件 —— WPF 类比：MainWindow，里面组合多个 UserControl
function App() {
  return (
    <main className="card">
      <h1>React 第一个组件</h1>
      <p className="hint">下面两个 Greeting 是同一个组件，传了不同的 props。</p>

      <Greeting name="小明" />
      <Greeting name="老师" />
    </main>
  );
}

export default App;
