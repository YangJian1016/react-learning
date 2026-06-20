# 第 6 课：Context + 共享状态

## 目标

这一课练的是 React Context：

1. 理解什么是共享状态
2. 理解为什么要用 Context 避免 props drilling
3. 理解 Provider / useContext 的关系
4. 理解深层组件如何直接读取和修改共享状态

## 运行

```bash
cd lesson-06-context-share
npm install
npm run dev
```

## 页面结构

1. 顶部 Header 直接读取共享主题并切换
2. 中间 Board 读取共享计数和主题
3. 控制区通过 Context 传入的函数修改状态
4. 深层组件直接消费 Context，不需要 props 层层传递

## WPF 对照

| React | WPF |
|---|---|
| Context | App 级共享数据 / 单例状态 |
| Provider | 数据源包装器 |
| useContext | 直接拿共享对象 |
| props drilling | 多层 UserControl 传参 |

## 练习

1. 再加一个 Context 管用户名
2. 把主题颜色继续细分成卡片主题和背景主题
3. 给深层组件再嵌套两层，验证仍能直接读 Context
4. 尝试把 Context 拆成多个小 Context，观察区别
