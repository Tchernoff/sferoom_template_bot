const { Bot, webhookCallback } = require("grammy");

const token = process.env.BOT_TOKEN;

if (!token) {
  throw new Error("BOT_TOKEN is not set");
}

const bot = new Bot(token);

// Ответ на /start
bot.command("start", async (ctx) => {
  await ctx.reply("Привет");
});

// Для Vercel:
module.exports = async function handler(req, res) {
  // Telegram шлёт POST на webhook
  if (req.method !== "POST") {
    res.status(200).send("Bot is running");
    return;
  }

  return webhookCallback(bot, "http")(req, res);
};