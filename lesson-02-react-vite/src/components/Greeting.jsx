// 函数组件：接收 props，返回 JSX（类似 XAML + 少量绑定）
function Greeting({ name }) {
  let message;

  if (name === '老师') {
    message = '你好，老师！今天我们从 React 组件开始。';
  } else {
    message = `你好，${name}！欢迎学习 React 前端。`;
  }

  return (
    <div className="greeting">
      <p>{message}</p>
    </div>
  );
}

export default Greeting;
