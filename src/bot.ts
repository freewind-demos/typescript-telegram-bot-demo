/**
 * Telegram Bot Demo - TypeScript + Vite
 *
 * 本演示项目展示如何使用 Telegraf 库开发 Telegram 机器人
 *
 * 运行方式:
 * 1. 在 Telegram 上找 @BotFather 创建机器人，获取 Bot Token
 * 2. 设置环境变量: export TELEGRAM_BOT_TOKEN="你的token"
 * 3. 运行: pnpm bot
 */

import { Telegraf } from 'telegraf';

// 获取 Bot Token
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;

if (!BOT_TOKEN) {
  console.error('请设置环境变量 TELEGRAM_BOT_TOKEN');
  console.log('在终端运行: export TELEGRAM_BOT_TOKEN="你的BotFather给的Token"');
  process.exit(1);
}

// 创建 Bot 实例
const bot = new Telegraf(BOT_TOKEN);

// ============================================
// 基础命令处理
// ============================================

// /start 命令 - 机器人启动时发送
bot.start((ctx) => {
  const name = ctx.from.first_name;
  ctx.replyWithHTML(`
<b>👋 你好 ${name}！</b>

欢迎使用 Telegram Bot 演示！

这是一个用 TypeScript + Telegraf 编写的演示机器人。

<b>可用命令：</b>
/help - 显示帮助信息
/echo - 回复你的消息
/buttons - 显示按钮示例
/info - 显示你的信息
  `);
});

// /help 命令 - 显示帮助
bot.help((ctx) => {
  ctx.replyWithHTML(`
<b>📚 帮助信息</b>

这个演示机器人包含以下功能：

<code>/start</code> - 开始使用机器人
<code>/help</code> - 显示此帮助
<code>/echo [文字]</code> - 回复你发送的文字
<code>/buttons</code> - 显示内联按钮示例
<code>/info</code> - 显示你的用户信息

<b>你也可以直接发送文字，机器人会 echo 回你的消息！</b>
  `);
});

// /info 命令 - 显示用户信息
bot.command('info', (ctx) => {
  const user = ctx.from;
  ctx.replyWithHTML(`
<b>👤 你的信息</b>

<b>ID:</b> <code>${user.id}</code>
<b>名字:</b> ${user.first_name} ${user.last_name || ''}
<b>用户名:</b> @${user.username || '无'}
<b>语言:</b> ${user.language_code || '未知'}
  `);
});

// ============================================
// 消息处理
// ============================================

// 处理普通文本消息 - Echo 功能
bot.on('text', (ctx) => {
  const text = ctx.message.text;

  // 忽略命令
  if (text.startsWith('/')) {
    return;
  }

  ctx.reply(`📝 你说: ${text}`);
});

// 处理照片
bot.on('photo', (ctx) => {
  const photo = ctx.message.photo[0];
  ctx.replyWithHTML(`
<b>📷 收到照片！</b>

文件 ID: <code>${photo.file_id}</code>
尺寸: ${photo.width}x${photo.height}
  `);
});

// 处理 sticker
bot.on('sticker', (ctx) => {
  const sticker = ctx.message.sticker;
  ctx.replyWithHTML(`
<b>🎨 收到贴纸！</b>

名称: ${sticker.emoji}
Set: ${sticker.set_name || '未知'}
  `);
});

// ============================================
// 按钮示例
// ============================================

bot.command('buttons', (ctx) => {
  // 内联按钮
  ctx.replyWithHTML('<b>内联按钮示例</b>', {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '🔗 打开 Google', url: 'https://google.com' },
          { text: '📢 我们的频道', url: 'https://t.me/example' }
        ],
        [
          { text: '👍 点赞', callback_data: 'like' },
          { text: '👎 点踩', callback_data: 'dislike' }
        ]
      ]
    }
  });

  // 普通键盘按钮
  setTimeout(() => {
    ctx.replyWithHTML('<b>普通按钮示例</b>', {
      reply_markup: {
        keyboard: [
          [
            { text: '📊 显示统计' },
            { text: '⚙️ 设置' }
          ],
          [
            { text: '📞 联系管理员' }
          ]
        ],
        resize_keyboard: true,
        one_time_keyboard: false
      }
    });
  }, 500);
});

// 处理内联按钮的回调
bot.action(['like', 'dislike'], (ctx) => {
  const action = (ctx.callbackQuery as any).data;
  const emoji = action === 'like' ? '👍' : '👎';

  ctx.answerCbQuery(`${emoji} 你选择了 ${action}`);
});

// ============================================
// 错误处理
// ============================================

bot.catch((err) => {
  console.error('Bot 错误:', err);
});

// ============================================
// 启动机器人
// ============================================

console.log('🤖 启动 Telegram Bot...');
console.log(`📡 监听模式: long polling`);
console.log('按 Ctrl+C 停止\n');

bot.launch().then(() => {
  console.log('✅ 机器人已启动！');
  console.log('发送 /start 给机器人开始使用\n');
});

// 优雅退出
process.once('SIGINT', () => {
  console.log('\n👋 正在停止机器人...');
  bot.stop('SIGINT');
  process.exit(0);
});

process.once('SIGTERM', () => {
  console.log('\n👋 正在停止机器人...');
  bot.stop('SIGTERM');
  process.exit(0);
});

export default bot;
