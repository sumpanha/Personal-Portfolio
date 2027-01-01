import { loadLocalEnv } from '../server/lib/env.js'
import { sendTelegramHtml } from '../server/lib/telegram.js'

loadLocalEnv()

const sendTest = process.argv.includes('--test')
const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim()
const existingChatId = (process.env.TELEGRAM_CHAT_ID || '').trim()

if (!token) {
  console.error('\nMissing TELEGRAM_BOT_TOKEN in .env.local')
  console.error('Steps:')
  console.error('  1. Open Telegram and message @BotFather -> /newbot')
  console.error('  2. Copy the bot token into .env.local as TELEGRAM_BOT_TOKEN=...')
  console.error('  3. Open your new bot in Telegram and send "hi"')
  console.error('  4. Re-run: npm run telegram:setup\n')
  process.exit(1)
}

async function main() {
  const meRes = await fetch(`https://api.telegram.org/bot${token}/getMe`, {
    signal: AbortSignal.timeout(8000),
  })
  const meData = await meRes.json()
  if (!meRes.ok || !meData.ok) {
    console.error('Invalid TELEGRAM_BOT_TOKEN:', meData.description || meRes.status)
    process.exit(1)
  }

  console.log(`\nBot verified: @${meData.result.username} (${meData.result.first_name})`)

  let detectedUsername = ''
  let targetChatId = existingChatId

  if (existingChatId) {
    const chatRes = await fetch(
      `https://api.telegram.org/bot${token}/getChat?chat_id=${encodeURIComponent(existingChatId)}`,
      { signal: AbortSignal.timeout(8000) },
    )
    const chatData = await chatRes.json()
    if (chatRes.ok && chatData.ok && chatData.result) {
      const chat = chatData.result
      const fullName = [chat.first_name, chat.last_name].filter(Boolean).join(' ') || chat.title || 'Unknown'
      detectedUsername = chat.username || ''
      console.log(
        `Configured chat verified: ${chat.id} (${fullName}${detectedUsername ? `, @${detectedUsername}` : ''})`,
      )
    }
  } else {
    const updatesRes = await fetch(`https://api.telegram.org/bot${token}/getUpdates`, {
      signal: AbortSignal.timeout(8000),
    })
    const updatesData = await updatesRes.json()

    const chats = new Map()
    for (const update of updatesData.result || []) {
      const msg = update.message || update.edited_message || update.channel_post
      const chat = msg?.chat
      if (chat?.id) {
        chats.set(String(chat.id), {
          id: String(chat.id),
          type: chat.type,
          name: [chat.first_name, chat.last_name].filter(Boolean).join(' ') || chat.title || 'Unknown',
          username: chat.username || '',
        })
      }
    }

    if (chats.size === 0) {
      console.log('\nNo recent messages found for this bot yet.')
      console.log(`-> Open https://t.me/${meData.result.username} in Telegram, tap Start, and send "hi".`)
      console.log('-> Then run: npm run telegram:setup\n')
      return
    }

    console.log('\nFound Telegram chat(s):')
    for (const chat of chats.values()) {
      console.log(
        `  TELEGRAM_CHAT_ID=${chat.id}   (${chat.name}${chat.username ? `, @${chat.username}` : ''}, type: ${chat.type})`,
      )
    }
    const firstChat = [...chats.values()][0]
    targetChatId = firstChat.id
    detectedUsername = firstChat.username
  }

  if (detectedUsername) {
    console.log(`Detected Telegram username: @${detectedUsername}`)
  }

  if (sendTest && targetChatId) {
    process.env.TELEGRAM_CHAT_ID = targetChatId
    const result = await sendTelegramHtml(
      '<b>Portfolio Backend Connected!</b>\n\nYour panha.dev Messenger &amp; Guestbook alerts will arrive right here.',
    )
    console.log('Test message sent to Telegram! message_id:', result.messageId)
  }
}

main().catch((error) => {
  console.error('Telegram setup check failed:', error.message, error.cause || '')
  process.exit(1)
})
