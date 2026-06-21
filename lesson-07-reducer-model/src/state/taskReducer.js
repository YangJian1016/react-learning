import { FILTERS, TASK_ACTIONS } from './taskActions.js';

export const initialTaskState = {
  draft: '',
  filter: FILTERS.ALL,
  tasks: [
    { id: 1, title: '读懂 reducer 的参数签名', done: true, priority: 'high' },
    { id: 2, title: '新增一条任务并切换完成状态', done: false, priority: 'medium' },
    { id: 3, title: '练习筛选 all/active/done', done: false, priority: 'low' },
  ],
};

export function taskReducer(state, action) {
  switch (action.type) {
    case TASK_ACTIONS.DRAFT_CHANGE: {
      return { ...state, draft: action.payload };
    }
    case TASK_ACTIONS.TASK_ADD: {
      const title = String(state.draft || '').trim();
      if (!title) return state;

      const nextTask = {
        id: Date.now(),
        title,
        done: false,
        priority: action.payload?.priority || 'medium',
      };

      return {
        ...state,
        draft: '',
        tasks: [nextTask, ...state.tasks],
      };
    }
    case TASK_ACTIONS.TASK_TOGGLE: {
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload ? { ...task, done: !task.done } : task
        ),
      };
    }
    case TASK_ACTIONS.TASK_REMOVE: {
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    }
    case TASK_ACTIONS.TASK_CLEAR_DONE: {
      return {
        ...state,
        tasks: state.tasks.filter((task) => !task.done),
      };
    }
    case TASK_ACTIONS.FILTER_CHANGE: {
      return {
        ...state,
        filter: action.payload,
      };
    }
    default:
      return state;
  }
}
