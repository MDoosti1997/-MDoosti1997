require('dotenv').config();
const express = require('express');
const TelegramBot = require('node-telegram-bot-api');

const app = express();
const bot = new TelegramBot(process.env.TELEGRAM_TOKEN, { polling: true });

const mainMenu = {
    reply_markup: {
        keyboard: [
            ['خانه', 'تعرفه'],
            ['خدمات', 'تماس با ما']
        ],
        resize_keyboard: true
    }
};

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, 'سلام! به ربات Socialino خوش آمدید 🌟', mainMenu);
});

bot.on('message', (msg) => {
    const text = msg.text;

    if (text === 'خانه') {
        bot.sendMessage(msg.chat.id, '🏠 شما در صفحه اصلی هستید', mainMenu);
    } else if (text === 'تعرفه') {
        bot.sendMessage(msg.chat.id, `💰 تعرفه خدمات ما:
- ساخت ربات: از 5 میلیون تومان
- طراحی سایت: از 15 میلیون تومان
- ساخت تیزر: قیمت توافقی`, mainMenu);
    } else if (text === 'خدمات') {
        bot.sendMessage(msg.chat.id, `📋 خدمات ما:
1. ساخت انواع ربات تلگرام
2. طراحی سایت
3. تولید محتوای ویدیویی`, mainMenu);
    } else if (text === 'تماس با ما') {
        bot.sendMessage(msg.chat.id, `📩 برای تماس با ما:
Email: mohammad.doosti1997@gmail.com`, mainMenu);
    }
});

app.get('/', (req, res) => {
    res.send('Socialino Bot is running 🚀');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
