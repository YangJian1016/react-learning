// ============================================================
// 第 1 部分：变量、函数、事件
// WPF 类比：x:Name 找控件 → querySelector；Click 事件 → addEventListener
// ============================================================

const nameInput = document.querySelector('#name-input'); // 获取 id 为 name-input 的输入框（≈ x:Name="nameInput"）
const greetButton = document.querySelector('#greet-btn'); // 获取「打招呼」按钮
const clearButton = document.querySelector('#clear-btn'); // 获取「清空」按钮
const message = document.querySelector('#message'); // 获取显示问候语的消息区域

function buildGreeting(name) { // 定义普通函数，接收名字字符串，返回问候语
  const trimmedName = name.trim(); // 去掉首尾空格，避免用户误输入空格

  if (trimmedName === '') { // 若名字为空
    return '名字不能为空'; // 返回错误提示
  }

  if (trimmedName === '老师') { // 特殊名字的分支处理
    return '你好，老师！今天我们从 JS 开始。'; // 返回定制问候语
  }

  return `你好，${trimmedName}！欢迎学习 React 前端。`; // 模板字符串，用 ${} 插入变量
}

greetButton.addEventListener('click', () => { // 给按钮绑定 click 事件（≈ button.Click += ...）
  message.textContent = buildGreeting(nameInput.value); // 读取输入框的值，更新消息文字
});

clearButton.addEventListener('click', () => { // 绑定「清空」按钮的点击事件
  nameInput.value = ''; // 清空输入框内容
  message.textContent = '等待输入…'; // 恢复默认提示文字
  nameInput.focus(); // 把光标移回输入框，方便继续输入
});

nameInput.addEventListener('keydown', (event) => { // 监听键盘按下事件
  if (event.key === 'Enter') { // 若按的是 Enter 键
    greetButton.click(); // 模拟点击「打招呼」按钮，复用同一套逻辑
  }
});

// ============================================================
// 第 2 部分：数组、map、filter
// WPF 类比：ObservableCollection + LINQ —— collection.Where(...).Select(...)
// ============================================================

const members = [ // 定义成员数组，每个元素是一个对象（≈ List<TeamMember>）
  { name: '张三', role: '前端' }, // 第一个成员：姓名 + 角色
  { name: '李四', role: '后端' },
  { name: '王五', role: '测试' },
  { name: '赵六', role: '产品' },
];

const filterInput = document.querySelector('#filter-input'); // 筛选输入框
const memberList = document.querySelector('#member-list'); // 用来渲染列表的 <ul>

function renderMembers(keyword = '') { // 渲染成员列表；keyword 默认空字符串
  const trimmed = keyword.trim().toLowerCase(); // 统一转小写，实现不区分大小写搜索

  const visible = members.filter((member) => { // filter 保留满足条件的项（≈ LINQ .Where()）
    if (trimmed === '') { // 没有关键字时
      return true; // 保留所有成员
    }
    return member.name.toLowerCase().includes(trimmed); // 名字包含关键字才保留
  });

  memberList.innerHTML = visible // 把数组转成 HTML 字符串，写入列表容器
    .map( // map 把每个元素映射为新值（≈ LINQ .Select()）
      (member) =>
        `<li><strong>${member.name}</strong> <span class="tag">${member.role}</span></li>` // 每个成员对应一个 <li>
    )
    .join(''); // 把字符串数组拼成一个完整 HTML 字符串
}

filterInput.addEventListener('input', () => { // 输入框内容变化时触发（每敲一个字都会触发）
  renderMembers(filterInput.value); // 用当前输入值重新渲染列表
});

renderMembers(); // 页面加载后立即渲染一次，显示全部成员

// ============================================================
// 第 3 部分：fetch 异步请求
// WPF 类比：await httpClient.GetFromJsonAsync<List<User>>(url)
// ============================================================

const fetchButton = document.querySelector('#fetch-btn'); // 「加载远程用户」按钮
const fetchStatus = document.querySelector('#fetch-status'); // 显示加载状态的文字
const apiUserList = document.querySelector('#api-user-list'); // 显示 API 返回用户的列表

const API_URL = 'https://jsonplaceholder.typicode.com/users'; // 远程接口地址（测试用假数据）

async function loadRemoteUsers() { // async 声明异步函数，内部可以用 await
  fetchButton.disabled = true; // 请求期间禁用按钮，防止重复点击
  fetchStatus.textContent = '加载中…'; // 更新状态提示
  apiUserList.innerHTML = ''; // 清空旧列表

  try { // try 捕获请求过程中的错误
    const response = await fetch(API_URL); // 发 HTTP GET 请求，await 等待响应（≈ HttpClient.GetAsync）

    if (!response.ok) { // response.ok 为 false 表示 4xx / 5xx 错误
      throw new Error(`HTTP ${response.status}`); // 主动抛出错误，进入 catch
    }

    const users = await response.json(); // 把响应体解析为 JSON 数组（≈ 反序列化）

    apiUserList.innerHTML = users // 渲染 API 返回的用户列表
      .map((user) => `<li><strong>${user.name}</strong> — ${user.email}</li>`) // 每个 user 转成一个 <li>
      .join(''); // 拼接成 HTML

    fetchStatus.textContent = `成功加载 ${users.length} 个用户`; // 显示成功信息和数量
  } catch (error) { // 网络错误或 HTTP 错误都会到这里
    fetchStatus.textContent = `加载失败：${error.message}`; // 把错误信息展示给用户
  } finally { // 无论成功失败都会执行
    fetchButton.disabled = false; // 恢复按钮可点击
  }
}

fetchButton.addEventListener('click', loadRemoteUsers); // 点击按钮时调用异步加载函数
