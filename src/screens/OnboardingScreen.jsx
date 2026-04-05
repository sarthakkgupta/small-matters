import React, { useState, useEffect, useRef } from 'react'

// ── Conversation script ──────────────────────────────────────────────────────

const STEPS = [
  {
    id: 'welcome',
    getMessage: () =>
      "Hello there, and welcome to Small Matters! 💛\n\nI'm so glad you found us. This is a place where your lifetime of experience becomes a gift to someone who really needs it.\n\nI'd love to learn a little about you — just a friendly chat, nothing formal. It'll only take a few minutes.\n\nTo start... what's your name?",
    field: 'name',
    placeholder: 'Type your first name here...',
    inputType: 'text',
  },
  {
    id: 'age',
    getMessage: (p) =>
      `What a lovely name, ${p.name}! It's so wonderful to meet you. 😊\n\nHow old are you? I ask because the more life experience behind you, the more valuable your perspective. (And you can absolutely skip this if you'd prefer!)`,
    field: 'age',
    placeholder: 'Your age, or just press Skip...',
    skippable: true,
  },
  {
    id: 'expertise',
    getMessage: (p) =>
      `${p.age ? `${p.age} years of living — that is truly something. ` : ''}I'd love to hear about your background, ${p.name}.\n\nWhat did you spend most of your working life doing? What are the things you know really, really well? Don't be modest — the experience that feels "normal" to you is often remarkable to others.`,
    field: 'expertise',
    placeholder: 'E.g., 30 years in finance, high school teacher, retired nurse...',
    chips: ['Business & Management', 'Finance & Investing', 'Healthcare & Medicine', 'Education & Teaching', 'Engineering & Technology', 'Law & Legal', 'Arts, Design & Media', 'Other / Mixed'],
  },
  {
    id: 'helpType',
    getMessage: (p) =>
      `That sounds like a lifetime of real, hard-won wisdom, ${p.name}. The kind you simply can't find in a book! 🌟\n\nWhat kinds of questions do you feel most comfortable helping someone with? Pick as many as feel right — or just describe it in your own words.`,
    field: 'helpType',
    placeholder: 'Or describe it in your own words...',
    chips: ['Career decisions & job hunting', 'Money, saving & investing', 'Starting or running a business', 'Workplace situations', 'Life transitions & big decisions', 'Family & relationships', 'Health & wellbeing', 'Technology & computers'],
    multiSelect: true,
  },
  {
    id: 'availability',
    getMessage: (p) =>
      `Perfect. There are people right now who would love to hear from someone just like you.\n\nHow much time do you have to spare each week? Even just one short call makes a real difference — so truly, whatever feels comfortable is wonderful.`,
    field: 'availability',
    chips: ['A few calls a week', 'About once a week', 'A couple of times a month', 'Whenever I feel like it'],
    placeholder: 'Or tell me in your own words...',
  },
  {
    id: 'preference',
    getMessage: (p) =>
      `That's more than enough — you'd be amazed what 10 minutes from someone like you can do for a young person.\n\nLast question, ${p.name}. How do you prefer to connect? Some people like to read a little background first; others are happy to just pick up and start talking. What feels right to you?`,
    field: 'preference',
    chips: ["I like to read about them first", "Happy to jump right into a call", "I'd rather send a message first", "I'll take it case by case"],
    placeholder: 'Or tell me in your own words...',
  },
]

// ── Sub-components ───────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-4" aria-label="AI is typing">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center flex-shrink-0 shadow-sm">
        <span className="text-sm" aria-hidden="true">✨</span>
      </div>
      <div className="bg-white rounded-2xl rounded-bl-sm px-4 py-3 shadow-card">
        <div className="flex gap-1 items-center h-5">
          <span className="typing-dot w-2 h-2 bg-gray-300 rounded-full" style={{ animationDelay: '0ms' }} />
          <span className="typing-dot w-2 h-2 bg-gray-300 rounded-full" style={{ animationDelay: '180ms' }} />
          <span className="typing-dot w-2 h-2 bg-gray-300 rounded-full" style={{ animationDelay: '360ms' }} />
        </div>
      </div>
    </div>
  )
}

function AIBubble({ text }) {
  return (
    <div className="flex items-end gap-2 mb-5 screen-enter">
      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center flex-shrink-0 shadow-sm">
        <span className="text-sm" aria-hidden="true">✨</span>
      </div>
      <div
        className="max-w-[82%] bg-white rounded-2xl rounded-bl-sm px-4 py-3.5 shadow-card"
        style={{ lineHeight: '1.6' }}
      >
        {text.split('\n').map((line, i) => (
          <p key={i} className={`text-[16px] text-gray-700 ${i > 0 && line ? 'mt-2' : ''} ${!line ? 'mt-1' : ''}`}>
            {line}
          </p>
        ))}
      </div>
    </div>
  )
}

function UserBubble({ text }) {
  return (
    <div className="flex justify-end mb-5 screen-enter">
      <div
        className="max-w-[78%] rounded-2xl rounded-br-sm px-4 py-3.5 shadow-sm"
        style={{ background: 'linear-gradient(135deg, #FF9A72, #FF7C4D)' }}
      >
        <p className="text-[16px] text-white font-medium" style={{ lineHeight: '1.5' }}>{text}</p>
      </div>
    </div>
  )
}

function CompletionCard({ profile, onGetStarted }) {
  return (
    <div className="flex flex-col items-center text-center px-6 py-8 screen-up">
      <div className="text-6xl mb-5 celebrate" aria-hidden="true">🌟</div>
      <h2 className="text-2xl font-bold text-gray-800 mb-3">
        You're all set, {profile.name || 'friend'}!
      </h2>
      <p className="text-gray-500 text-base leading-relaxed mb-6 max-w-xs">
        Welcome to the Small Matters family. Someone out there is about to be so grateful you showed up today.
      </p>

      {/* Profile summary */}
      <div className="w-full bg-white rounded-3xl shadow-card p-5 mb-6 text-left">
        <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-3">Your profile</p>
        <div className="flex flex-col gap-2">
          {profile.name && <Row label="Name" value={profile.name} />}
          {profile.expertise && <Row label="Background" value={profile.expertise} />}
          {profile.helpType && <Row label="Best at helping with" value={profile.helpType} />}
          {profile.availability && <Row label="Availability" value={profile.availability} />}
        </div>
      </div>

      <button
        onClick={onGetStarted}
        className="w-full bg-gradient-to-r from-peach-500 to-peach-400 text-white font-bold text-lg py-4 rounded-3xl shadow-float btn-press"
        style={{ minHeight: '60px' }}
      >
        Let's get started →
      </button>
    </div>
  )
}

function Row({ label, value }) {
  return (
    <div className="flex gap-3 items-start">
      <span className="text-xs text-gray-400 font-medium w-28 pt-0.5 flex-shrink-0">{label}</span>
      <span className="text-sm text-gray-700 font-medium flex-1">{value}</span>
    </div>
  )
}

// ── Main Component ───────────────────────────────────────────────────────────

export default function OnboardingScreen({ onComplete }) {
  const [messages, setMessages] = useState([])
  const [step, setStep] = useState(0)
  const [profile, setProfile] = useState({})
  const [inputVal, setInputVal] = useState('')
  const [selectedChips, setSelectedChips] = useState([])
  const [isTyping, setIsTyping] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const bottomRef = useRef(null)
  const inputRef = useRef(null)

  // Show first AI message on mount
  useEffect(() => {
    setIsTyping(true)
    const t = setTimeout(() => {
      setIsTyping(false)
      setMessages([{ id: 1, role: 'ai', text: STEPS[0].getMessage({}) }])
    }, 1800)
    return () => clearTimeout(t)
  }, [])

  // Auto-scroll to bottom
  useEffect(() => {
    const t = setTimeout(() => {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, 80)
    return () => clearTimeout(t)
  }, [messages, isTyping, isDone])

  const currentStep = STEPS[step]

  function toggleChip(chip) {
    if (currentStep.multiSelect) {
      setSelectedChips(prev =>
        prev.includes(chip) ? prev.filter(c => c !== chip) : [...prev, chip]
      )
    } else {
      setSelectedChips([chip])
    }
  }

  function handleSend(overrideText) {
    const text = overrideText ?? (
      selectedChips.length > 0
        ? selectedChips.join(', ')
        : inputVal.trim()
    )
    if (!text) return

    const userMsg = { id: Date.now(), role: 'user', text }
    setMessages(prev => [...prev, userMsg])
    setInputVal('')
    setSelectedChips([])

    const newProfile = { ...profile, [currentStep.field]: text }
    setProfile(newProfile)

    const nextStep = step + 1

    // Final step done
    if (nextStep >= STEPS.length) {
      setIsTyping(true)
      setTimeout(() => {
        setIsTyping(false)
        setMessages(prev => [
          ...prev,
          {
            id: Date.now(),
            role: 'ai',
            text: `I am so glad I got to hear all of that, ${newProfile.name || 'friend'}. 🌟\n\nYou sound like exactly the kind of person someone out there has been hoping to find. Let me show you who's waiting for you today.`,
          },
        ])
        setTimeout(() => setIsDone(true), 1200)
      }, 1400)
      return
    }

    // Advance to next step
    setIsTyping(true)
    const delay = 1000 + Math.floor(Math.random() * 700)
    setTimeout(() => {
      setIsTyping(false)
      const nextMsg = STEPS[nextStep].getMessage(newProfile)
      setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: nextMsg }])
      setStep(nextStep)
    }, delay)
  }

  function handleSkip() {
    const newProfile = { ...profile, [currentStep.field]: '' }
    setProfile(newProfile)

    const skipMsg = { id: Date.now(), role: 'user', text: '(skipped)' }
    setMessages(prev => [...prev, skipMsg])
    setInputVal('')
    setSelectedChips([])

    const nextStep = step + 1
    if (nextStep >= STEPS.length) {
      setIsDone(true)
      return
    }

    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        role: 'ai',
        text: STEPS[nextStep].getMessage(newProfile),
      }])
      setStep(nextStep)
    }, 900)
  }

  const canSend = inputVal.trim().length > 0 || selectedChips.length > 0

  return (
    <div className="min-h-screen flex flex-col bg-cream-100">
      {/* Header */}
      <div
        className="pt-12 pb-4 px-5 flex items-center justify-between flex-shrink-0"
        style={{ background: 'linear-gradient(160deg, #FFF0E0 0%, #FFF8F2 100%)' }}
      >
        <div>
          <p className="text-xs text-peach-500 font-semibold uppercase tracking-widest mb-0.5">Small Matters</p>
          <h1 className="text-xl font-bold text-gray-800">Getting to know you</h1>
        </div>
        {/* Progress dots */}
        <div className="flex gap-1.5" aria-label={`Step ${step + 1} of ${STEPS.length}`}>
          {STEPS.map((_, i) => (
            <div
              key={i}
              className="rounded-full transition-all duration-300"
              style={{
                width: i === step ? '20px' : '8px',
                height: '8px',
                backgroundColor: i < step ? '#FF9A72' : i === step ? '#FF7C4D' : '#FFD5B8',
              }}
            />
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 overflow-y-auto px-4 py-4" style={{ WebkitOverflowScrolling: 'touch' }}>
        {messages.map(msg =>
          msg.role === 'ai'
            ? <AIBubble key={msg.id} text={msg.text} />
            : <UserBubble key={msg.id} text={msg.text} />
        )}
        {isTyping && <TypingIndicator />}
        {isDone && !isTyping && (
          <CompletionCard profile={profile} onGetStarted={() => onComplete(profile)} />
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input area — hidden once done */}
      {!isDone && !isTyping && messages.length > 0 && (
        <div
          className="flex-shrink-0 px-4 pb-8 pt-3 border-t border-cream-200 bg-white"
          style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.04)' }}
        >
          {/* Chips */}
          {currentStep?.chips && (
            <div className="flex flex-wrap gap-2 mb-3">
              {currentStep.chips.map(chip => {
                const selected = selectedChips.includes(chip)
                return (
                  <button
                    key={chip}
                    onClick={() => toggleChip(chip)}
                    className="px-3 py-2 rounded-2xl text-sm font-medium transition-all btn-press"
                    style={{
                      backgroundColor: selected ? '#FF7C4D' : '#FFF0E4',
                      color: selected ? '#fff' : '#FF6B3D',
                      border: `1.5px solid ${selected ? '#FF7C4D' : '#FFD5B8'}`,
                      minHeight: '40px',
                    }}
                    aria-pressed={selected}
                  >
                    {chip}
                  </button>
                )
              })}
            </div>
          )}

          {/* Text input row */}
          <div className="flex gap-2 items-end">
            <textarea
              ref={inputRef}
              value={inputVal}
              onChange={e => setInputVal(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  if (canSend) handleSend()
                }
              }}
              placeholder={currentStep?.placeholder || 'Type here...'}
              rows={1}
              className="flex-1 resize-none rounded-2xl px-4 py-3 text-[17px] text-gray-700 placeholder-gray-300 bg-cream-100 border border-cream-200 focus:outline-none focus:border-peach-300 focus:bg-white transition-colors"
              style={{ minHeight: '50px', maxHeight: '100px', lineHeight: '1.4' }}
              aria-label="Your response"
            />
            <button
              onClick={() => handleSend()}
              disabled={!canSend}
              className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 btn-press transition-all"
              style={{
                background: canSend
                  ? 'linear-gradient(135deg, #FF9A72, #FF7C4D)'
                  : '#FFE8D6',
              }}
              aria-label="Send message"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M22 2L11 13M22 2L15 22 11 13 2 9l20-7z" stroke={canSend ? 'white' : '#FFB899'} strokeWidth="2" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* Skip / multi-select continue */}
          <div className="flex gap-3 mt-2.5">
            {currentStep?.skippable && (
              <button
                onClick={handleSkip}
                className="text-gray-400 text-sm font-medium px-3 py-1.5 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Skip this one →
              </button>
            )}
            {currentStep?.multiSelect && selectedChips.length > 0 && (
              <button
                onClick={() => handleSend()}
                className="ml-auto text-peach-500 text-sm font-semibold px-4 py-1.5 rounded-xl bg-peach-100 btn-press"
              >
                Continue ({selectedChips.length} selected) →
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
