import { createContext, useContext } from 'react';

const CounterContext = createContext(null);

export function CounterProvider({ value, children }) {
  return <CounterContext.Provider value={value}>{children}</CounterContext.Provider>;
}

export function useCounter() {
  const context = useContext(CounterContext);

  if (!context) {
    throw new Error('useCounter 必须放在 CounterProvider 里面使用');
  }

  return context;
}
