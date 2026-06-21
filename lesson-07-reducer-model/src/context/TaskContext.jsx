// ============================================================
// 第一行：从 React 里引入我们需要用到的三个"工具"
//   - createContext：创建一个"全局仓库"（Context），后面所有组件都能从里面拿数据
//   - useContext：在组件里"取用"仓库里的数据
//   - useReducer：上一课学的 reducer 状态管理 Hook（state + dispatch 那套）
// ============================================================
import { createContext, useContext, useReducer } from 'react';

// ============================================================
// 下面几行：从别的文件里"导入"已经写好的 action 构造函数
// 这些函数的作用：帮我们快速生成 action 对象（{ type, payload }）
// 比如 draftChangeAction('hello') 会返回 { type: 'draft/change', payload: 'hello' }
// 好处：不用每次手写对象，避免 type 字符串拼错
// ============================================================
import {
  draftChangeAction,   // 生成"改输入框内容"的 action
  filterChangeAction,  // 生成"切换筛选 tab"的 action
  taskAddAction,       // 生成"新增一条任务"的 action
  taskClearDoneAction, // 生成"清空所有已完成任务"的 action
  taskRemoveAction,    // 生成"删除某条任务"的 action
  taskToggleAction,    // 生成"勾选/取消勾选某条任务"的 action
} from '../state/taskActions.js'; // ../ 表示回到上一级目录

// ============================================================
// 导入 reducer 函数 和 初始状态
//   - initialTaskState：应用启动时 state 的默认值（draft、filter、tasks 等）
//   - taskReducer：纯函数，接收 (旧 state, action)，返回新 state
// ============================================================
import { initialTaskState, taskReducer } from '../state/taskReducer.js';

// ============================================================
// createContext(null)：创建一个"空仓库"
// 传 null 作为默认值，意思是"在没有 Provider 包裹时，仓库里什么都没有"
// TaskContext 这个变量本身我们后面不会直接用，它是 React 内部的标识
// ============================================================
const TaskContext = createContext(null);

// ============================================================
// TaskProvider：这是一个"组件"，但它的特殊职责是"当仓库管理员"
// 你把它包裹在最外层（比如 main.jsx 里 <TaskProvider><App /></TaskProvider>），
// 那么它里面的所有子孙组件，无论嵌套多深，都能通过 useTasks() 拿到数据。
//
// { children } 是 React 组件的特殊写法：
// 表示"夹在 <TaskProvider> 和 </TaskProvider> 标签之间的内容"。
// 比如 <TaskProvider><App /></TaskProvider>，那么 children 就是 <App />。
// ============================================================
export function TaskProvider({ children }) {
  // ============================================================
  // useReducer 上节课讲过了，它返回一个数组，我们解构出两个东西：
  //   - state：当前的全部状态数据（{ draft, filter, tasks }）
  //   - dispatch：一个"发令枪"函数，调用它就会触发 reducer 执行
  // 传入两个参数：
  //   - taskReducer：我们写好的纯函数，负责根据 action 算新 state
  //   - initialTaskState：应用启动时 state 的初始值
  // ============================================================
  const [state, dispatch] = useReducer(taskReducer, initialTaskState);

  // ============================================================
  // value 是我们要"放进仓库"、让所有子组件都能拿到的东西。
  //
  // 注意我们没有把 dispatch 直接暴露出去！
  // 而是封装成了一个个"语义化的函数"（changeDraft、addTask…）。
  // 这样组件使用者（比如你写 Board.jsx 的时候）根本不需要知道 action 长啥样、
  // type 是什么字符串、payload 怎么拼装——只管调用 addTask() 就行。
  // 这叫"API 封装"：把复杂的细节藏起来，对外暴露简单好用的接口。
  // ============================================================
  const value = {
    // ---- 数据部分：把整个 state 放出去，组件可以读 state.draft / state.tasks 等 ----
    state,

    // ---- 操作部分：下面每一个都是"发 action 的快捷函数" ----
    // changeDraft：输入框内容变化时调用
    //   参数 value：输入框里最新的文字
    //   内部会 dispatch 一个 draft/change action，payload 就是新文字
    changeDraft: (value) => dispatch(draftChangeAction(value)),

    // addTask：点击"新增任务"按钮时调用
    //   参数 priority：优先级，不传默认是 'medium'（中）
    //   这就是 ES6 的"默认参数"语法：调用时 addTask() 等价于 addTask('medium')
    addTask: (priority = 'medium') => dispatch(taskAddAction(priority)),

    // toggleTask：点击 checkbox 勾选/取消勾选时调用
    //   参数 taskId：要切换状态的那条任务的 id（数字）
    toggleTask: (taskId) => dispatch(taskToggleAction(taskId)),

    // removeTask：点击"删除"按钮时调用
    //   参数 taskId：要删除的那条任务的 id
    removeTask: (taskId) => dispatch(taskRemoveAction(taskId)),

    // clearDone：点击"清空已完成"按钮时调用
    //   不需要参数，因为"清空所有已完成"不需要知道额外信息
    clearDone: () => dispatch(taskClearDoneAction()),

    // changeFilter：点击筛选按钮（全部/未完成/已完成）时调用
    //   参数 filter：要切换到哪个筛选，值是 'all' / 'active' / 'done'
    changeFilter: (filter) => dispatch(filterChangeAction(filter)),
  };

  // ============================================================
  // TaskContext.Provider：这是仓库的"供应点"。
  // 它接收一个 value 属性，把我们上面组装好的 value 向下广播给所有子孙组件。
  // {children} 就是被它包裹的内容（整个 App），原样渲染出来。
  //
  // 可以把它想象成：在组件树的某个高处挂了一个"WiFi 路由器"，
  // value 就是"WiFi 信号"，下面任何组件"连上 WiFi"（useTasks）就能用。
  // ============================================================
  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// ============================================================
// useTasks：这是一个"自定义 Hook"（名字必须以 use 开头，这是 React 的规定）。
// 它的作用：让组件可以非常简单地拿到仓库里的数据和操作函数。
//
// 组件里怎么用？举个例子：
//   const { state, addTask, toggleTask } = useTasks();
// 就这一行，直接解构出你想要的东西，不用再写 useContext(TaskContext) 了。
// ============================================================
export function useTasks() {
  // ============================================================
  // useContext(TaskContext)：去"连 WiFi"，拿到最近的 Provider 广播的 value。
  // 如果组件没有被 TaskProvider 包裹（在 WiFi 覆盖范围外），
  // 那拿到的就是 createContext 时传的默认值 null。
  // ============================================================
  const context = useContext(TaskContext);

  // ============================================================
  // 安全检查：如果 context 是 null，说明组件忘了被 TaskProvider 包裹。
  // 这时候直接抛出一个明确的错误提示，而不是让组件默默报错、难定位问题。
  // 这是业内最佳实践，帮新手快速发现"啊我忘了包 Provider"。
  // ============================================================
  if (!context) {
    throw new Error('useTasks 必须在 TaskProvider 内使用');
  }

  // ============================================================
  // 一切正常：把仓库里的 value 返回出去。
  // 调用方（组件）解构后就能拿到 state 和各种操作函数了。
  // ============================================================
  return context;
}