export interface BotIntent {
  keywords: string[]
  responses: string[]
  /**
   * Higher priority wins when a message matches multiple intents.
   * 4 = a specific project, 3 = a specific fact, 2 = general "about",
   * 1 = conversational (greeting/thanks).
   */
  priority?: number
}

export interface ChatMessage {
  id: string
  role: 'user' | 'bot'
  text: string
  timestamp: number
}

export interface ChatRequest {
  message: string
  sessionId: string
  context?: ChatMessage[]
}
