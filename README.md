# TypeScript Telegram Bot Demo

一个展示如何使用 TypeScript 开发 Telegram 机器人的演示项目。

## 技术栈

- **TypeScript** - 类型安全
- **tsx** - 运行 TypeScript
- **Telegraf** - Telegram Bot API 库

## 快速开始

### 1. 创建机器人

1. 在 Telegram 中搜索 **@BotFather**
2. 发送 `/newbot`
3. 按提示设置机器人名称和用户名
4. 复制获得的 **Bot Token**

### 2. 设置环境变量

```bash
export TELEGRAM_BOT_TOKEN="你的BotToken"
```

### 3. 运行

```bash
# 安装依赖
pnpm install

# 运行基础 Bot
pnpm bot

# 运行键盘菜单 Bot
pnpm bot:keyboard
```

## 项目文件

### `src/bot.ts` - 基础 Bot

展示 Telegraf 的核心功能：

- `/start` - 开始命令
- `/help` - 帮助信息
- `/info` - 显示用户信息
- `/echo` - Echo 功能
- `/buttons` - 按钮示例
- 处理照片、贴纸等媒体

### `src/bot-keyboard.ts` - 键盘菜单

展示如何创建自定义键盘菜单：

- 内联按钮 (Inline Keyboard)
- 回复键盘 (Reply Keyboard)
- 回调按钮 (Callback Buttons)
- 多层菜单导航
- `/menu` - 显示主菜单

## 常用命令

| 命令 | 功能 |
|------|------|
| `/start` | 开始使用机器人 |
| `/help` | 显示帮助信息 |
| `/info` | 显示你的用户信息 |
| `/buttons` | 显示按钮示例 |
| `/menu` | 显示键盘菜单 |

## Telegraf 核心概念

### Context (ctx)

每个 handler 收到的 `ctx` 包含：

- `ctx.from` - 用户信息
- `ctx.chat` - 聊天信息
- `ctx.message` - 消息内容
- `ctx.reply()` - 回复消息

### Handler 类型

```typescript
// 命令
bot.command('start', (ctx) => { ... })

// 文本消息
bot.on('text', (ctx) => { ... })

// 照片
bot.on('photo', (ctx) => { ... })

// 回调（按钮）
bot.action('callback_data', (ctx) => { ... })
```

### 按钮

```typescript
// 内联按钮
{
  inline_keyboard: [
    [{ text: 'Google', url: 'https://google.com' }],
    [{ text: '确定', callback_data: 'confirm' }]
  ]
}

// 回复键盘
{
  keyboard: [
    [{ text: '选项1' }],
    [{ text: '选项2' }]
  ],
  resize_keyboard: true
}
```

## 学习资源

- [Telegraf 文档](https://telegraf.js.org)
- [Telegram Bot API](https://core.telegram.org/bots/api)
- [BotFather](https://t.me/botfather)

## 部署

可以使用以下方式部署：

- **Railway** - 简单的 Node.js 部署
- **Render** - 免费托管选项
- **VPS** - 传统服务器部署

记得设置环境变量 `TELEGRAM_BOT_TOKEN`！
