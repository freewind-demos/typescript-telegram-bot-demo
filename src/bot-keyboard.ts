/**
 * 键盘菜单示例
 *
 * 展示如何创建自定义键盘菜单
 */

import { Telegraf } from 'telegraf';

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
if (!BOT_TOKEN) {
  console.error('请设置环境变量 TELEGRAM_BOT_TOKEN');
  process.exit(1);
}

const bot = new Telegraf(BOT_TOKEN);

// ============================================
// 主菜单
// ============================================

bot.command('menu', (ctx) => {
  ctx.replyWithHTML('<b>🎛️ 主菜单</b>\n\n请选择一个选项：', {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '📚 教程', callback_data: 'tutorial' },
          { text: '⚙️ 设置', callback_data: 'settings' }
        ],
        [
          { text: '📊 统计', callback_data: 'stats' },
          { text: '❓ 帮助', callback_data: 'help' }
        ],
        [
          { text: '📞 联系', callback_data: 'contact' }
        ]
      ]
    }
  });
});

// ============================================
// 设置菜单
// ============================================

bot.action('settings', (ctx) => {
  ctx.replyWithHTML(`
<b>⚙️ 设置</b>

请选择要修改的设置：
  `, {
    reply_markup: {
      inline_keyboard: [
        [
          { text: '🔔 通知', callback_data: 'notif_on' },
          { text: '🔕 静音', callback_data: 'notif_off' }
        ],
        [
          { text: '◀️ 返回菜单', callback_data: 'back_menu' }
        ]
      ]
    }
  });
  ctx.answerCbQuery();
});

// ============================================
// Tutorial 菜单
// ============================================

bot.action('tutorial', (ctx) => {
  ctx.replyWithHTML(`
<b>📚 教程</b>

这是一个 Telegram Bot 开发教程：

1️⃣ 首先找 @BotFather 创建机器人
2️⃣ 获取 Bot Token
3️⃣ 使用 Telegraf 库开发
4️⃣ 部署到服务器

详细文档: https://telegraf.js.org
  `, {
    reply_markup: {
      inline_keyboard: [
        [{ text: '◀️ 返回菜单', callback_data: 'back_menu' }]
      ]
    }
  });
  ctx.answerCbQuery();
});

// ============================================
// 返回菜单
// ============================================

bot.action('back_menu', (ctx) => {
  ctx.editMessageReplyMarkup({
    inline_keyboard: [
      [
        { text: '📚 教程', callback_data: 'tutorial' },
        { text: '⚙️ 设置', callback_data: 'settings' }
      ],
      [
        { text: '📊 统计', callback_data: 'stats' },
        { text: '❓ 帮助', callback_data: 'help' }
      ],
      [
        { text: '📞 联系', callback_data: 'contact' }
      ]
    ]
  });
  ctx.answerCbQuery();
});

// ============================================
// 统计页面
// ============================================

bot.action('stats', (ctx) => {
  ctx.replyWithHTML(`
<b>📊 使用统计</b>

今日活跃用户: <code>1,234</code>
总消息数: <code>56,789</code>
机器人运行时长: <code>7 天</code>

🕐 最后更新: 现在
  `, {
    reply_markup: {
      inline_keyboard: [
        [{ text: '◀️ 返回菜单', callback_data: 'back_menu' }]
      ]
    }
  });
  ctx.answerCbQuery();
});

// ============================================
// 帮助页面
// ============================================

bot.action('help', (ctx) => {
  ctx.replyWithHTML(`
<b>❓ 帮助</b>

常见问题：

❓ 如何使用？
→ 发送 /start 开始

❓ 机器人没反应？
→ 检查网络连接

❓ 如何联系我们？
→ 发送 /contact

❓ 有更多问题？
→ 访问我们的网站
  `, {
    reply_markup: {
      inline_keyboard: [
        [{ text: '◀️ 返回菜单', callback_data: 'back_menu' }]
      ]
    }
  });
  ctx.answerCbQuery();
});

// ============================================
// 联系
// ============================================

bot.action('contact', (ctx) => {
  ctx.replyWithHTML(`
<b>📞 联系我们</b>

📧 邮箱: support@example.com
🌐 网站: https://example.com
💬 在线客服: @admin_user
  `, {
    reply_markup: {
      inline_keyboard: [
        [{ text: '◀️ 返回菜单', callback_data: 'back_menu' }]
      ]
    }
  });
  ctx.answerCbQuery();
});

// ============================================
// 设置操作
// ============================================

bot.action('notif_on', (ctx) => {
  ctx.answerCbQuery('🔔 通知已开启！', { show_alert: true });
});

bot.action('notif_off', (ctx) => {
  ctx.answerCbQuery('🔕 通知已静音！', { show_alert: true });
});

// ============================================
// 启动
// ============================================

bot.launch().then(() => {
  console.log('✅ 键盘菜单 Bot 已启动！');
  console.log('发送 /menu 查看菜单\n');
});

process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
