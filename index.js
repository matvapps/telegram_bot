const { Telegraf, Markup } = require("telegraf");

// Можна прописати токен прямо тут, але краще зберігати його в змінних оточення.
const HARDCODED_TOKEN = "8956598574:AAHxTg4cRzgSNk75-5wqJBvYEPTolNpfOTY"; // напиши сюди свій токен, якщо не хочеш використовувати змінні оточення
const token = process.env.BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN || HARDCODED_TOKEN;
if (!token) {
  console.error("Error: BOT_TOKEN environment variable is not set, and hardcoded token is not configured.");
  process.exit(1);
}

const bot = new Telegraf(token);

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

bot.command("spin", (ctx) => {
  ctx.reply("Крутимо колесо фортуни! 🎡");
});

bot.on("text", (ctx) => {
  ctx.reply(`Ти написав: ${ctx.message.text}`);
});

bot.launch()
  .then(() => console.log("Bot started."))
  .catch((err) => {
    console.error("Bot launch error:", err);
    process.exit(1);
  });

process.once("SIGINT", () => bot.stop("SIGINT"));
process.once("SIGTERM", () => bot.stop("SIGTERM"));
