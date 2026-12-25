// DeepShard Telegram bot webhook.
// Replies through the webhook response itself (method field), so no bot
// token is stored in this repo or needed by the function.
const crypto = require('crypto');

// SHA-256 of the webhook secret_token set via setWebhook.
const SECRET_HASH = '90fbb05ddffd1c74128e009e61f354b68b667d62ebb000c40f825b6163b4da2f';

const PLAY_URL = 'https://www.deepshard.app/play.html';
const WELCOME_ANIMATION = 'https://www.deepshard.app/img/welcome-dig.mp4';

function welcome(chatId, firstName) {
  const hello = firstName ? `Hello, ${firstName}!` : 'Hello, miner!';
  return {
    method: 'sendAnimation',
    chat_id: chatId,
    animation: WELCOME_ANIMATION,
    caption:
      `⛏️ ${hello}\n\n` +
      'Welcome to DeepShard — Active Dive.\n' +
      'One shared mine, dug to 4,168 m by 1,531 miners.\n\n' +
      'Pick your miner class, dive the Crystal Field, fill your cargo ' +
      'with crystal, and ride the lift home before the lantern dies.',
    reply_markup: {
      inline_keyboard: [
        [{ text: '▶️ Play', web_app: { url: PLAY_URL } }],
        [
          { text: '👥 Join community', url: 'https://www.deepshard.app/' },
          { text: '𝕏 Follow X', url: 'https://x.com/geordiomint' },
        ],
        [
          { text: '🛒 Shop', web_app: { url: PLAY_URL + '?screen=shop' } },
          { text: '👥 Invite friends', web_app: { url: PLAY_URL + '?screen=invite' } },
        ],
      ],
    },
  };
}

function help(chatId) {
  return {
    method: 'sendMessage',
    chat_id: chatId,
    text:
      'How to play DeepShard — Active Dive:\n\n' +
      '1. Tap Play and pick your miner class.\n' +
      '2. Hold a direction to dig through the Crystal Field.\n' +
      '3. Fill your cargo with crystal, amber and rainbow ore.\n' +
      '4. Watch the lantern oil — ride the lift home before it dies.\n' +
      '5. Sell your haul, upgrade your gear, dive deeper.',
    reply_markup: {
      inline_keyboard: [[{ text: '▶️ Play', web_app: { url: PLAY_URL } }]],
    },
  };
}

module.exports = (req, res) => {
  if (req.method !== 'POST') {
    res.status(200).json({ ok: true, service: 'deepshard-telegram-webhook' });
    return;
  }
  const secret = req.headers['x-telegram-bot-api-secret-token'] || '';
  const hash = crypto.createHash('sha256').update(String(secret)).digest('hex');
  if (hash !== SECRET_HASH) {
    res.status(401).json({ ok: false });
    return;
  }
  const update = req.body || {};
  const msg = update.message || update.edited_message || {};
  const chatId = msg.chat && msg.chat.id;
  const text = String(msg.text || '').trim();
  if (!chatId) {
    res.status(200).json({ ok: true });
    return;
  }
  const cmd = text.split(/\s+/)[0].split('@')[0].toLowerCase();
  if (cmd === '/help') {
    res.status(200).json(help(chatId));
  } else if (cmd === '/play' || cmd === '/shop') {
    res.status(200).json(welcome(chatId, msg.from && msg.from.first_name));
  } else {
    // /start (including referral payloads like /start ref_123) and anything else
    res.status(200).json(welcome(chatId, msg.from && msg.from.first_name));
  }
};
