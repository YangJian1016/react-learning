import { useCounter } from '../../context/CounterContext.jsx';

function DeepCounterButton() {
  const { count, increment, decrement } = useCounter();

  return (
    <div className="deep-box">
      <p className="hint">这个组件在很深的层级里，但它不需要任何 props 也能拿到共享状态。</p>
      <div className="button-row">
        <button className="primary" type="button" onClick={increment}>
          深层 +1
        </button>
        <button className="danger" type="button" onClick={decrement}>
          深层 -1
        </button>
      </div>
      <p className="hint">当前深层看到的计数：{count}</p>
    </div>
  );
}

export default DeepCounterButton;
