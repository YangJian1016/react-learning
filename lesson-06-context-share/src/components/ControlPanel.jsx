function ControlPanel({ onIncrement, onDecrement, onReset }) {
  return (
    <div className="button-row">
      <button className="primary" type="button" onClick={onIncrement}>
        + 1
      </button>
      <button className="danger" type="button" onClick={onDecrement}>
        - 1
      </button>
      <button className="secondary" type="button" onClick={onReset}>
        重置
      </button>
    </div>
  );
}

export default ControlPanel;
