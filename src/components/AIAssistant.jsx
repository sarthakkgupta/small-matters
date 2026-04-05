import React, { useState, useEffect, useRef } from 'react'

// ── Knowledge base ───────────────────────────────────────────────────────────

const KNOWLEDGE = [
  {
    keywords: ['accept', 'take a request', 'say yes', 'how do i help'],
    response: "To accept a help request, just tap the orange 'Accept' button on any request card on your Home screen. It'll take you to the person's full story — you can read all about them before starting the call. Take your time! 😊",
  },
  {
    keywords: ['pass', 'skip', 'say no', 'not interested', 'decline'],
    response: "Absolutely no pressure! Just tap the 'Pass' button on any card and it simply disappears. There's no penalty — we only want you connecting with people you feel genuinely comfortable helping.",
  },
  {
    keywords: ['call', 'phone call', 'how long', 'how does a call work', 'start call'],
    response: "Every call on Small Matters is short — just 5 to 15 minutes. You'll always see the time estimate on the request card before you commit. Once you're on a call, there's a live timer on screen so you always know where you stand. There's also a gentle AI Coach that gives you little prompts if you ever feel stuck. 🙂",
  },
  {
    keywords: ['ai coach', 'suggestions', 'prompts', 'hints during call'],
    response: "During a call you'll see a floating 'AI Coach' panel at the bottom of your screen. It quietly suggests things like \"Ask about their timeline\" or \"Share a story from your experience.\" You can tap it to expand it, or simply ignore it — it's entirely up to you.",
  },
  {
    keywords: ['impact', 'impact tab', 'stats', 'my numbers', 'how many', 'gratitude'],
    response: "The Impact tab (the heart icon at the bottom of your screen) shows all the good you've been doing! You'll see how many people you've helped, how many hours you've given, and you can read every thank-you message people have sent. It's a beautiful thing to look back on. 💛",
  },
  {
    keywords: ['streak', 'fire', 'days', 'purpose streak', 'flame'],
    response: "Your Purpose Streak shows how many days this week you've helped someone. It's not about competition — just a gentle reminder that you're showing up and it matters. Even one call a week keeps your streak alive!",
  },
  {
    keywords: ['message first', 'message before', 'text them', 'send a message'],
    response: "On the request detail screen, below the big 'Start Call' button, you'll find a 'Message First' option. This lets you send a quick note to the person before jumping into a call — great if you want to break the ice or clarify something first.",
  },
  {
    keywords: ['navigate', 'how do i get to', 'where is', 'home', 'go back'],
    response: "The two main tabs are at the very bottom of your screen — the house icon takes you Home (where your requests are), and the heart icon takes you to your Impact page. From any detail screen, there's always a back arrow in the top left to get you home.",
  },
  {
    keywords: ['request', 'people', 'who is waiting', 'who needs help'],
    response: "Your Home screen shows 2–4 help requests, each carefully matched to your expertise. Every card shows the person's name, what they need, and how long the call will take. You're never shown requests outside your areas — only ones that suit you.",
  },
  {
    keywords: ['profile', 'my profile', 'my information', 'change my answers', 'update'],
    response: "Your profile was set up during the welcome conversation you had when you joined! Right now you can view it in the Impact tab. If you'd ever like to update anything, just let me know here and I can walk you through it.",
  },
  {
    keywords: ['nervous', 'scared', 'anxious', 'worried', 'not sure', 'doubt'],
    response: "That's completely understandable — many of our members felt the same way before their first call. Here's what usually happens: you start talking, you realize you know more than you thought, and by the end you both feel wonderful. You've got this. And I'm always here if you need a pep talk! 💪",
  },
  {
    keywords: ['thank', 'thanks', 'thank you', 'helpful'],
    response: "That makes me so happy to hear! You're very welcome. Is there anything else I can help you with today? 😊",
  },
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
    response: "Hello! So lovely to hear from you. How can I help you today? You can ask me anything about the app, or just tell me what's on your mind.",
  },
  {
    keywords: ['confetti', 'celebration', 'stars', 'after call', 'what happens after'],
    response: "After you finish a call, you'll see a lovely summary screen with a thank-you message from the person you just helped — and a little celebration! Their gratitude message will also be saved forever in your Impact tab.",
  },
  {
    keywords: ['who made', 'about', 'what is this app', 'what is small matters'],
    response: "Small Matters is a platform that connects retired professionals with younger people who need quick, meaningful guidance. The idea is simple: a 10-minute call with someone like you can genuinely change a person's day — or their life. No complexity, no pressure. Just a call.",
  },
]

const QUICK_QUESTIONS = [
  'How do I accept a request?',
  'How does a call work?',
  'What is the Impact tab?',
  "I'm nervous — any advice?",
]

const DEFAULT_RESPONSE =
  "I want to make sure I give you the right answer — could you tell me a little more about what you're looking for? I'm here and I have all the time in the world! 😊"

function getAIResponse(message) {
  const lower = message.toLowerCase()
  for (const entry of KNOWLEDGE) {
    if (entry.keywords.some(k => lower.includes(k))) {
      return entry.response
    }
  }
  return DEFAULT_RESPONSE
}

// ── Sub-components ───────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center flex-shrink-0">
        <span className="text-xs" aria-hidden="true">✨</span>
      </div>
      <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-2.5 shadow-card">
        <div className="flex gap-1 items-center h-4">
          <span className="typing-dot w-1.5 h-1.5 bg-gray-300 rounded-full" style={{ animationDelay: '0ms' }} />
          <span className="typing-dot w-1.5 h-1.5 bg-gray-300 rounded-full" style={{ animationDelay: '180ms' }} />
          <span className="typing-dot w-1.5 h-1.5 bg-gray-300 rounded-full" style={{ animationDelay: '360ms' }} />
        </div>
      </div>
    </div>
  )
}

function AIChatBubble({ text }) {
  return (
    <div className="flex items-end gap-2 mb-3 screen-enter">
      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center flex-shrink-0">
        <span className="text-xs" aria-hidden="true">✨</span>
      </div>
      <div className="max-w-[80%] bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-card">
        <p className="text-[15px] text-gray-700 leading-relaxed">{text}</p>
      </div>
    </div>
  )
}

function UserChatBubble({ text }) {
  return (
    <div className="flex justify-end mb-3 screen-enter">
      <div
        className="max-w-[78%] rounded-2xl rounded-br-sm px-4 py-3"
        style={{ background: 'linear-gradient(135deg, #FF9A72, #FF7C4D)' }}
      >
        <p className="text-[15px] text-white font-medium leading-relaxed">{text}</p>
      </div>
    </div>
  )
}

// ── Main component ───────────────────────────────────────────────────────────

export default function AIAssistant({ currentScreen, userProfile }) {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([])
  const [inputVal, setInputVal] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [hasGreeted, setHasGreeted] = useState(false)
  const [unread, setUnread] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  const name = userProfile?.name || 'friend'

  // Greeting on first open
  useEffect(() => {
    if (isOpen && !hasGreeted) {
      setHasGreeted(true)
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages([{
          id: 1,
          role: 'ai',
          text: `Hello, ${name}! 👋 I'm your personal helper on Small Matters. I'm always here — ask me anything about the app, or tell me if something is confusing. What can I help you with today?`,
        }])
      }, 900)
    }
    if (isOpen) {
      setUnread(false)
      setTimeout(() => inputRef.current?.focus(), 400)
    }
  }, [isOpen])

  useEffect(() => {
    const t = setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 60)
    return () => clearTimeout(t)
  }, [messages, isTyping])

  function sendMessage(text) {
    const trimmed = text?.trim() || inputVal.trim()
    if (!trimmed) return

    setMessages(prev => [...prev, { id: Date.now(), role: 'user', text: trimmed }])
    setInputVal('')
    setIsTyping(true)

    const delay = 700 + Math.floor(Math.random() * 600)
    setTimeout(() => {
      setIsTyping(false)
      const reply = getAIResponse(trimmed)
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: reply }])
    }, delay)
  }

  // Don't show during active call — it would clutter the minimal UI
  if (currentScreen === 'call') return null

  // Positioning: lift above bottom nav on nav screens
  const navScreens = ['home', 'impact']
  const bottomOffset = navScreens.includes(currentScreen) ? '80px' : '24px'

  return (
    <>
      {/* Floating button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed right-4 z-50 btn-press float-pill"
          style={{ bottom: bottomOffset }}
          aria-label="Open AI assistant"
        >
          <div
            className="flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full shadow-float"
            style={{ background: 'linear-gradient(135deg, #FF9A72 0%, #FF7C4D 100%)' }}
          >
            <div className="w-7 h-7 rounded-full bg-white/25 flex items-center justify-center">
              <span className="text-sm" aria-hidden="true">✨</span>
            </div>
            <span className="text-white text-sm font-semibold">Need help?</span>
            {unread && (
              <span className="w-2 h-2 rounded-full bg-yellow-300 absolute -top-0.5 -right-0.5" />
            )}
          </div>
        </button>
      )}

      {/* Drawer overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end" aria-modal="true" role="dialog" aria-label="AI Assistant">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Sheet */}
          <div
            className="relative bg-cream-100 rounded-t-3xl flex flex-col"
            style={{
              height: '78vh',
              maxWidth: '384px',
              width: '100%',
              margin: '0 auto',
              boxShadow: '0 -8px 40px rgba(0,0,0,0.15)',
              animation: 'slideInUp 0.35s cubic-bezier(0.22, 1, 0.36, 1) both',
            }}
          >
            {/* Handle bar */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-gray-200" />
            </div>

            {/* Header */}
            <div
              className="flex items-center justify-between px-5 py-3 border-b border-cream-200"
              style={{ background: 'linear-gradient(160deg, #FFF0E0 0%, #FFF8F2 100%)' }}
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center shadow-sm">
                  <span className="text-base" aria-hidden="true">✨</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Your AI Helper</p>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    <p className="text-xs text-gray-400">Always here for you</p>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="w-9 h-9 rounded-2xl bg-white flex items-center justify-center shadow-card btn-press"
                aria-label="Close assistant"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6l12 12" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4" style={{ WebkitOverflowScrolling: 'touch' }}>
              {messages.map(msg =>
                msg.role === 'ai'
                  ? <AIChatBubble key={msg.id} text={msg.text} />
                  : <UserChatBubble key={msg.id} text={msg.text} />
              )}
              {isTyping && <TypingIndicator />}

              {/* Quick questions — show only at start */}
              {messages.length === 1 && !isTyping && (
                <div className="mt-2 mb-3">
                  <p className="text-xs text-gray-400 font-medium mb-2 px-1">Quick questions:</p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_QUESTIONS.map(q => (
                      <button
                        key={q}
                        onClick={() => sendMessage(q)}
                        className="px-3 py-2 rounded-2xl text-sm font-medium btn-press"
                        style={{ backgroundColor: '#FFF0E4', color: '#FF6B3D', border: '1.5px solid #FFD5B8' }}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Input */}
            <div className="flex-shrink-0 px-4 pb-8 pt-3 border-t border-cream-200 bg-white">
              <div className="flex gap-2 items-end">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={e => setInputVal(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && sendMessage()}
                  placeholder="Ask me anything..."
                  className="flex-1 rounded-2xl px-4 py-3 text-[16px] text-gray-700 placeholder-gray-300 bg-cream-100 border border-cream-200 focus:outline-none focus:border-peach-300 focus:bg-white transition-colors"
                  style={{ minHeight: '50px' }}
                  aria-label="Ask the assistant"
                />
                <button
                  onClick={() => sendMessage()}
                  disabled={!inputVal.trim()}
                  className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 btn-press transition-all"
                  style={{
                    background: inputVal.trim()
                      ? 'linear-gradient(135deg, #FF9A72, #FF7C4D)'
                      : '#FFE8D6',
                  }}
                  aria-label="Send message"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" stroke={inputVal.trim() ? 'white' : '#FFB899'} strokeWidth="2" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
