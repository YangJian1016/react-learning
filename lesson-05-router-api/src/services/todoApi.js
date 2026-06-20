// localStorage key：第 5 课统一存储入口。
const STORAGE_KEY = 'lesson-05-router-api-todos';
// API 模式：mock（本地）或 real（真实后端）。
const API_MODE = (import.meta.env.VITE_TODO_API_MODE || 'mock').toLowerCase();
// 真实后端地址，例如：http://localhost:3000
const API_BASE_URL = (import.meta.env.VITE_TODO_API_BASE_URL || '').trim();

// 首次没有本地数据时，给一组演示数据，方便直接看到页面效果。
const DEFAULT_TODOS = [
  {
    id: 1001,
    title: '浏览 Router 页面',
    done: false,
    priority: 'high',
    createdAt: new Date().toISOString(),
  },
  {
    id: 1002,
    title: '观察加载中状态',
    done: false,
    priority: 'medium',
    createdAt: new Date().toISOString(),
  },
  {
    id: 1003,
    title: '练习筛选与删除',
    done: true,
    priority: 'low',
    createdAt: new Date().toISOString(),
  },
];

function delay(ms = 300) {
  // 用 Promise + setTimeout 模拟真实网络延迟。
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

function buildUrl(path) {
  return `${API_BASE_URL}${path}`;
}

function ensureRealApiConfig() {
  if (!API_BASE_URL) {
    throw new Error('REAL 模式下请配置 VITE_TODO_API_BASE_URL');
  }
}

async function requestJson(path, options = {}) {
  ensureRealApiConfig();

  const response = await fetch(buildUrl(path), {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    let message = `请求失败（${response.status}）`;

    try {
      const payload = await response.json();
      if (payload && typeof payload.message === 'string' && payload.message.trim()) {
        message = payload.message;
      }
    } catch {
      // 忽略解析失败，保留默认错误信息。
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

function readTodos() {
  // 从 localStorage 读取字符串。
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return DEFAULT_TODOS;
  }

  try {
    // 解析后做数组校验，保证返回值结构稳定。
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // 解析失败时兜底空数组，防止页面崩溃。
    return [];
  }
}

function saveTodos(todos) {
  // 写回 localStorage 时统一 JSON 序列化。
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

export function getTodoApiMode() {
  return API_MODE;
}

export async function getTodos() {
  if (API_MODE === 'real') {
    return requestJson('/todos');
  }

  // 模拟 GET /todos
  await delay();
  return readTodos();
}

export async function addTodo({ title, priority }) {
  if (API_MODE === 'real') {
    return requestJson('/todos', {
      method: 'POST',
      body: JSON.stringify({
        title,
        priority,
        done: false,
        createdAt: new Date().toISOString(),
      }),
    });
  }

  // 模拟 POST /todos
  await delay();
  const nextTodo = {
    id: Date.now(),
    title,
    done: false,
    priority,
    createdAt: new Date().toISOString(),
  };

  const todos = [nextTodo, ...readTodos()];
  saveTodos(todos);
  return nextTodo;
}

export async function toggleTodo(id) {
  if (API_MODE === 'real') {
    const current = await requestJson(`/todos/${id}`);
    return requestJson(`/todos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ done: !current.done }),
    });
  }

  // 模拟 PATCH /todos/:id
  await delay();
  const todos = readTodos();
  const updatedTodos = todos.map((todo) => (todo.id === id ? { ...todo, done: !todo.done } : todo));
  const updated = updatedTodos.find((todo) => todo.id === id);
  saveTodos(updatedTodos);
  return updated;
}

export async function removeTodo(id) {
  if (API_MODE === 'real') {
    await requestJson(`/todos/${id}`, { method: 'DELETE' });
    return id;
  }

  // 模拟 DELETE /todos/:id
  await delay();
  const todos = readTodos();
  const updatedTodos = todos.filter((todo) => todo.id !== id);
  saveTodos(updatedTodos);
  return id;
}

export async function clearDone() {
  if (API_MODE === 'real') {
    const todos = await requestJson('/todos');
    const removedIds = todos.filter((todo) => todo.done).map((todo) => todo.id);
    await Promise.all(
      removedIds.map((id) => requestJson(`/todos/${id}`, { method: 'DELETE' }))
    );
    return removedIds;
  }

  // 模拟批量清理已完成任务。
  await delay();
  const todos = readTodos();
  const kept = todos.filter((todo) => !todo.done);
  const removedIds = todos.filter((todo) => todo.done).map((todo) => todo.id);
  saveTodos(kept);
  return removedIds;
}
