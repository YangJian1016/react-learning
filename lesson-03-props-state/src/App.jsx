// 从 react 包里导入两个 Hook：
// useState 用来保存会变化的数据；
// useMemo 用来缓存计算结果，避免每次都重复算。
import { useMemo, useState } from 'react';
// 导入问候组件（子组件）。
import Greeting from './components/Greeting.jsx';
// 导入成员卡片组件（子组件）。
import TeamMemberCard from './components/TeamMemberCard.jsx';
// 导入当前页面样式。
import './App.css';

// 初始成员数据：组件第一次渲染时会用这份数据。
const initialMembers = [
  // 每个成员对象里有 id、name、role。
  { id: 1, name: '小明', role: '前端' },
  { id: 2, name: '小红', role: '后端' },
  { id: 3, name: '小刚', role: '测试' },
];

// App 是根组件：页面的主要结构和逻辑都从这里开始。
function App() {
  // displayName：问候区显示的名字。
  // setDisplayName：更新这个名字的方法。
  const [displayName, setDisplayName] = useState('同学');

  // newName：表单里“新成员名字”输入框的值。
  // setNewName：更新输入框值。
  const [newName, setNewName] = useState('');

  // newRole：表单里“角色下拉框”的值。
  // 默认角色设为“前端”。
  const [newRole, setNewRole] = useState('前端');

  // keyword：筛选框里的关键词。
  const [keyword, setKeyword] = useState('');

  // members：当前成员列表（会被添加/删除）。
  const [members, setMembers] = useState(initialMembers);

  // clickCount：按钮点击次数计数器。
  const [clickCount, setClickCount] = useState(0);

  const [onlyFrontend, setOnlyFrontend] = useState(false);

  // visibleMembers：根据 keyword 过滤后的“可见成员列表”。
  // useMemo 的含义：只有 keyword 或 members 改变时，才重新计算。
  const visibleMembers = useMemo(() => {
    // 去掉前后空格并转小写，方便做不区分大小写匹配。
    const q = keyword.trim().toLowerCase();

    // 如果没有关键词，直接返回全部成员。
    if (!q) {
      return onlyFrontend ? members.filter((m) => m.role === '前端') : members;
    }

    // 有关键词时，匹配 name 或 role 中包含关键词的成员。
    return members.filter(
      (m) => (m.name.toLowerCase().includes(q) || m.role.toLowerCase().includes(q)) &&
        (!onlyFrontend || m.role === '前端')
    );
  }, [keyword, members, onlyFrontend]);

  // 处理“添加成员”表单提交。
  function handleAddMember(event) {
    // 阻止表单默认行为（默认会刷新页面）。
    event.preventDefault();

    // 把输入名字去空格，避免只输入空格。
    const trimmedName = newName.trim();
    // 如果名字为空，不继续添加。
    if (!trimmedName) {
      return;
    }

    // 组装一个新成员对象。
    const nextMember = {
      // 用当前时间戳做简单唯一 id（学习阶段够用）。
      id: Date.now(),
      // 使用清理后的名字。
      name: trimmedName,
      // 角色来自下拉框。
      role: newRole,
    };

    // 用函数式写法更新数组：把新成员追加到旧数组后面。
    setMembers((prev) => [...prev, nextMember]);
    // 添加后清空名字输入框，方便继续添加下一位。
    setNewName('');
  }

  // 处理删除成员。
  function handleRemoveMember(id) {
    // 过滤掉 id 匹配的那一项，得到新数组。
    setMembers((prev) => prev.filter((member) => member.id !== id));
  }

  // return 里的 JSX 就是“页面结构描述”。
  return (
    // 页面最外层容器。
    <main className="page">
      {/* 第 1 块卡片：问候 + 计数 */}
      <section className="card">
        <h1>第 3 课：Props、State、事件</h1>
        <p className="hint">你现在开始真正进入 React 的数据驱动开发。</p>

        {/* 标签和输入框通过 htmlFor + id 关联 */}
        <label className="label" htmlFor="display-name">
          1) 修改问候对象（state + input 事件）
        </label>

        {/* 受控输入框：value 由 state 决定，onChange 负责更新 state */}
        <input
          id="display-name"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="输入一个名字"
        />

        {/* 把名字通过 props 传给 Greeting 子组件 */}
        <Greeting name={displayName || '同学'} />

        {/* 点击按钮时，计数 +1 */}
        <button className="primary" onClick={() => setClickCount((c) => c + 1)}>
          点我计数
        </button>
        {/* 展示当前计数值 */}
        <p className="counter">按钮点击次数：{clickCount}</p>
      </section>

      {/* 第 2 块卡片：成员管理 */}
      <section className="card">
        <h2>2) 成员管理（列表渲染 + 表单事件）</h2>

        {/* 提交表单时触发 handleAddMember */}
        <form className="form-row" onSubmit={handleAddMember}>
          {/* 新成员名字输入框（受控） */}
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="成员名字"
          />

          {/* 新成员角色下拉框（受控） */}
          <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
            <option value="前端">前端</option>
            <option value="后端">后端</option>
            <option value="测试">测试</option>
            <option value="产品">产品</option>
          </select>

          {/* type="submit" 表示点击后提交表单 */}
          <button className="primary" type="submit">
            添加
          </button>
        </form>

        {/* 筛选输入框（受控）：更新 keyword */}
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="按名字或角色筛选"
        />

        <label className="checkbox-row">
          <input
            type="checkbox"
            checked={onlyFrontend}
            onChange={(e) => setOnlyFrontend(e.target.checked)}
          />
          <span>只看前端</span>
        </label>

        {/* 成员列表区域 */}
        <div className="member-list">
          {/* 三元表达式：没有数据时显示提示，有数据时渲染列表 */}
          {visibleMembers.length === 0 ? (
            <p className="hint">没有匹配的成员</p>
          ) : (
            // map：把数组里的每个成员对象，转换成一个 TeamMemberCard 组件。
            visibleMembers.map((member) => (
              <TeamMemberCard
                // key 是 React 列表渲染必需的稳定标识。
                key={member.id}
                // 把成员名字传给子组件。
                name={member.name}
                // 把成员角色传给子组件。
                role={member.role}
                // 把删除事件传给子组件；子组件点击后会回调这个函数。
                onRemove={() => handleRemoveMember(member.id)}
              />
            ))
          )}
        </div>
      </section>
    </main>
  );
}

// 导出 App，供 main.jsx 挂载使用。
export default App;
