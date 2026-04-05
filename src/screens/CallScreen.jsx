import React, { useState, useEffect, useRef } from 'react'
import { AI_SUGGESTIONS } from '../data/requests.js'

function formatTime(secs) {
  const m = Math.floor(secs / 60).toString().padStart(2, '0')
  const s = (secs % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

function WaveformIcon() {
  return (
    <svg viewBox="0 0 64 24" fill="none" className="w-16 h-6" aria-hidden="true">
      {[4, 10, 8, 14, 6, 12, 10, 16, 8, 12, 6, 10, 14, 8, 4].map((h, i) => (
        <rect
          key={i}
          x={i * 4 + 0.5}
          y={(24 - h) / 2}
          width="2.5"
          height={h}
          rx="1.25"
          fill="rgba(255,255,255,0.5)"
          style={{
            animation: `bar-grow ${0.5 + Math.random() * 0.5}s ${i * 0.04}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </svg>
  )
}

function EndCallIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-3.31-2.68M2 2l20 20" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function CallScreen({ request, onEndCall }) {
  const [elapsed, setElapsed] = useState(0)
  const [suggestionIndex, setSuggestionIndex] = useState(0)
  const [showSuggestion, setShowSuggestion] = useState(true)
  const [pillExpanded, setPillExpanded] = useState(false)
  const timerRef = useRef(null)
  const suggRef = useRef(null)

  const maxSeconds = request.time * 60

  useEffect(() => {
    timerRef.current = setInterval(() => setElapsed(e => e + 1), 1000)
    return () => clearInterval(timerRef.current)
  }, [])

  // Rotate suggestions every 35s
  useEffect(() => {
    suggRef.current = setInterval(() => {
      setShowSuggestion(false)
      setTimeout(() => {
        setSuggestionIndex(i => (i + 1) % AI_SUGGESTIONS.length)
        setShowSuggestion(true)
      }, 400)
    }, 35000)
    return () => clearInterval(suggRef.current)
  }, [])

  const remaining = maxSeconds - elapsed
  const progress = Math.min(elapsed / maxSeconds, 1)
  const isLow = remaining < 120 && remaining > 0

  const circumference = 2 * Math.PI * 54
  const offset = circumference - progress * circumference

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-between py-14 px-5 screen-up"
      style={{
        background: 'linear-gradient(160deg, #1C1410 0%, #2E1A10 50%, #1A2018 100%)',
      }}
    >
      {/* Status bar area */}
      <div className="w-full flex justify-between items-center px-1 mb-2">
        <span className="text-white/40 text-xs font-medium">On call</span>
        <div className="w-2 h-2 rounded-full bg-green-400 shadow-lg shadow-green-400/50" />
      </div>

      {/* Center section */}
      <div className="flex flex-col items-center gap-6 flex-1 justify-center">
        {/* Avatar + ring */}
        <div className="relative">
          {/* Progress ring */}
          <svg width="128" height="128" className="-rotate-90" aria-hidden="true">
            <circle cx="64" cy="64" r="54" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
            <circle
              cx="64" cy="64" r="54"
              fill="none"
              stroke={isLow ? '#FF5C3A' : '#FF9A72'}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              style={{ transition: 'stroke-dashoffset 1s linear, stroke 0.5s ease' }}
            />
          </svg>
          {/* Avatar */}
          <div
            className="absolute inset-0 m-4 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-float"
            style={{ backgroundColor: request.avatarColor }}
          >
            {request.avatar}
          </div>
        </div>

        {/* Name */}
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-1">{request.name}</h2>
          <p className="text-white/50 text-sm">{request.ask}</p>
        </div>

        {/* Timer */}
        <div className={`text-center ${isLow ? 'timer-warn' : ''}`}>
          <span className="text-5xl font-mono font-bold text-white tracking-tight">
            {formatTime(elapsed)}
          </span>
          {isLow && (
            <p className="text-orange-400 text-sm mt-1 font-medium">
              Wrapping up soon...
            </p>
          )}
        </div>

        {/* Waveform */}
        <div className="flex items-center gap-3">
          <WaveformIcon />
          <span className="text-white/30 text-xs">Live call</span>
          <WaveformIcon />
        </div>
      </div>

      {/* AI Suggestion pill */}
      <div className="w-full mb-8">
        <button
          onClick={() => setPillExpanded(e => !e)}
          className="float-pill w-full rounded-2xl px-5 py-3.5 flex items-start gap-3 btn-press"
          style={{
            background: 'rgba(255,255,255,0.10)',
            border: '1px solid rgba(255,255,255,0.15)',
            backdropFilter: 'blur(12px)',
          }}
          aria-expanded={pillExpanded}
          aria-label="AI coaching suggestion"
        >
          <span
            className="flex-shrink-0 w-7 h-7 rounded-xl bg-peach-400/20 flex items-center justify-center"
            aria-hidden="true"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#FF9A72" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="flex-1 min-w-0 text-left">
            <p className="text-white/40 text-[11px] font-semibold uppercase tracking-wide mb-0.5">
              AI Coach
            </p>
            <p
              className={`text-white/90 text-sm font-medium leading-snug transition-opacity duration-300 ${
                showSuggestion ? 'opacity-100' : 'opacity-0'
              }`}
            >
              {AI_SUGGESTIONS[suggestionIndex]}
            </p>
          </div>
        </button>
      </div>

      {/* End call */}
      <button
        onClick={onEndCall}
        className="w-20 h-20 rounded-full flex items-center justify-center shadow-float btn-press"
        style={{ background: 'linear-gradient(135deg, #EF4444 0%, #DC2626 100%)' }}
        aria-label="End call"
      >
        <EndCallIcon />
      </button>

      <p className="text-white/20 text-xs mt-4">Tap to end the call</p>
    </div>
  )
}
