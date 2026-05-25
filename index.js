const express = require("express");
const { Telegraf, Markup } = require("telegraf");

// Можна прописати токен прямо тут, але краще зберігати його в змінних оточення.
const HARDCODED_TOKEN = "8956598574:AAHxTg4cRzgSNk75-5wqJBvYEPTolNpfOTY"; // напиши сюди свій токен, якщо не хочеш використовувати змінні оточення
const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || HARDCODED_TOKEN;
if (!token) {
  console.error("Error: BOT_TOKEN environment variable is not set, and hardcoded token is not configured.");
  process.exit(1);
}

const bot = new Telegraf(token);
const app = express();

bot.start((ctx) => {
  return ctx.reply(
    "Привіт! Натисни кнопку, щоб відкрити міні-ап Telegram:",
    Markup.inlineKeyboard([
      [
        Markup.button.webApp(
          "Відкрити міні-ап",
          "https://calculator-tg-mini-app.vercel.app" // заміни на адресу свого міні-апу
        )
      ]
    ])
  );
});

bot.help((ctx) => ctx.reply("Надішли /start щоб почати, або напиши будь-який текст."));

// інтеграція з Express
app.use(bot.webhookCallback("/bot"));

// встановлюємо вебхук
bot.telegram.setWebhook("https://your-app.onrender.com/bot");

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Bot server running on port ${PORT}`);
});

// bot.launch()
//   .then(() => console.log("Bot started."))
//   .catch((err) => {
//     console.error("Bot launch error:", err);
//     process.exit(1);
//   });

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
