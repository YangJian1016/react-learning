import { useState } from 'react';
import { useCounter } from '../../context/CounterContext.jsx';

function DeepCounterButton() {
  const { count, increment, decrement, username, updateUsername } = useCounter();
  const [draftName, setDraftName] = useState('');

  function handleUpdateName() {
    updateUsername(draftName);
    setDraftName('');
  }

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
      <p className="hint">当前共享用户名：{username}</p>

      <div className="name-row">
        <input
          value={draftName}
          onChange={(e) => setDraftName(e.target.value)}
          placeholder="输入新用户名"
        />
        <button className="primary" type="button" onClick={handleUpdateName}>
          应用用户名
        </button>
      </div>
    </div>
  );
}

export default DeepCounterButton;
