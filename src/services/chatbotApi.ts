import { BOT_RESPONSES, FALLBACK_RESPONSES } from '@/data/chatbotResponses'
import { N8N_WEBHOOKS, N8N_BASE_URL } from '@/utils/constants'

/**
 * Client-side keyword matching engine.
 *
 * Matching is word-boundary aware and priority based:
 * - a keyword only matches as a whole word/phrase (so "hi" never matches "which"),
 * - when a message matches several intents, the most specific one wins.
 */
function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function matchesKeyword(message: string, keyword: string): boolean {
  const k = keyword.toLowerCase().trim()
  if (!k) return false
  return new RegExp(`\\b${escapeRegExp(k)}\\b`, 'i').test(message)
}

export function getKeywordResponse(message: string): string | null {
  const msg = message.toLowerCase().trim()
  if (!msg) return null

  let best: (typeof BOT_RESPONSES)[number] | null = null
  let bestPriority = -1
  let bestScore = 0

  for (const intent of BOT_RESPONSES) {
    let score = 0
    for (const keyword of intent.keywords) {
      if (matchesKeyword(msg, keyword)) {
        score += keyword.trim().split(/\s+/).length
      }
    }
    if (score === 0) continue

    const priority = intent.priority ?? 0
    if (priority > bestPriority || (priority === bestPriority && score > bestScore)) {
      best = intent
      bestPriority = priority
      bestScore = score
    }
  }

  if (best) {
    return best.responses[Math.floor(Math.random() * best.responses.length)]
  }
  return null
}

/**
 * Get a random fallback response.
 */
export function getFallbackResponse(): string {
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)]
}

// The n8n/Gemini endpoint is only used if a real instance is configured;
// otherwise we never fire a request at a placeholder URL.
const N8N_CONFIGURED = !N8N_BASE_URL.includes('your-n8n-instance')

/**
 * Send a message to the n8n/Gemini chatbot webhook.
 * Only called as a fallback when keyword matching finds no response
 * AND a real n8n instance is configured.
 */
export async function getN8nChatResponse(
  message: string,
  sessionId: string
): Promise<string> {
  if (!N8N_CONFIGURED) {
    return getFallbackResponse()
  }
  try {
    const res = await fetch(N8N_WEBHOOKS.chatbot, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, sessionId }),
    })
    if (res.ok) {
      const data = await res.json()
      return data.reply || data.output || getFallbackResponse()
    }
    return getFallbackResponse()
  } catch {
    return getFallbackResponse()
  }
}

/**
 * Main response function — keyword match first (instant + accurate),
 * then n8n/Gemini only if configured.
 */
export async function getBotResponse(
  message: string,
  sessionId: string
): Promise<string> {
  const keywordResponse = getKeywordResponse(message)
  if (keywordResponse) {
    return keywordResponse
  }
  return getN8nChatResponse(message, sessionId)
}
