import React, { useEffect, useState } from 'react'

const CONFETTI_COLORS = [
  '#FF9A72', '#FFB899', '#8DB5A0', '#A0CDB8', '#C4A7D4',
  '#7BA7D4', '#FDE68A', '#FCA5A5', '#86EFAC', '#93C5FD',
]

function ConfettiPiece({ style, color, shape }) {
  return (
    <div
      className="confetti-piece"
      style={{
        left: style.left,
        animationDuration: style.duration,
        animationDelay: style.delay,
        backgroundColor: shape === 'circle' ? color : undefined,
        borderRadius: shape === 'circle' ? '50%' : shape === 'rect' ? '2px' : '1px',
        width: shape === 'line' ? '3px' : '8px',
        height: shape === 'line' ? '14px' : '8px',
        background: shape !== 'circle' ? color : undefined,
        transform: `rotate(${style.rotate}deg)`,
      }}
    />
  )
}

function Confetti() {
  const pieces = Array.from({ length: 36 }, (_, i) => ({
    id: i,
    color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    shape: ['circle', 'rect', 'line'][i % 3],
    style: {
      left: `${(i * 2.8) % 100}%`,
      duration: `${2.2 + (i % 5) * 0.3}s`,
      delay: `${(i * 0.07) % 1.2}s`,
      rotate: Math.floor(Math.random() * 360),
    },
  }))

  return (
    <div className="pointer-events-none" aria-hidden="true">
      {pieces.map(p => (
        <ConfettiPiece key={p.id} style={p.style} color={p.color} shape={p.shape} />
      ))}
    </div>
  )
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="#FF9A72" aria-hidden="true">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  )
}

const GRATITUDE_QUOTES = {
  'Career': "Thank you so much — that was exactly what I needed. You gave me clarity I couldn't find anywhere else.",
  'Finance': "I feel so much less overwhelmed now. Thank you for making this feel manageable.",
  'Life Advice': "That perspective really helped. I'm going to handle it differently because of this call.",
  'Tech': "Super helpful — thank you for your patience and for sharing your experience!",
}

const AI_SUMMARIES = {
  'Career': "You helped {name} think through their career transition with clarity and confidence. You drew on real experience to help them frame their background strategically. This was a meaningful conversation.",
  'Finance': "You gave {name} a solid foundation for starting their retirement savings journey. Your guidance helped simplify a topic they found overwhelming. This is exactly the kind of help that changes outcomes.",
  'Life Advice': "You helped {name} gain fresh perspective on a challenging workplace situation. Your experience navigating similar dynamics gave them tools and confidence they didn't have before.",
  'Tech': "You helped {name} understand a concept that's been blocking their progress. Your patient explanation made a real difference.",
}

export default function PostCallScreen({ request, onDone }) {
  const [showConfetti, setShowConfetti] = useState(true)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
    const t = setTimeout(() => setShowConfetti(false), 4000)
    return () => clearTimeout(t)
  }, [])

  const summary = (AI_SUMMARIES[request.tag] || AI_SUMMARIES['Life Advice']).replace('{name}', request.name)
  const quote = GRATITUDE_QUOTES[request.tag] || GRATITUDE_QUOTES['Life Advice']

  return (
    <div className="min-h-screen bg-cream-100 flex flex-col screen-up">
      {showConfetti && <Confetti />}

      {/* Hero section */}
      <div
        className="pt-16 pb-10 px-5 flex flex-col items-center text-center"
        style={{
          background: 'linear-gradient(160deg, #FFF0E0 0%, #FFF8F2 70%, #EEF6F2 100%)',
        }}
      >
        {/* Celebration emoji */}
        <div className={`text-6xl mb-4 ${visible ? 'celebrate' : 'opacity-0'}`} aria-hidden="true">
          🌟
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          You helped {request.name} today.
        </h1>
        <p className="text-gray-500 text-base leading-relaxed max-w-xs">
          Someone came to you with a real need, and you showed up for them.
        </p>
      </div>

      <div className="px-5 py-6 flex flex-col gap-4 flex-1">
        {/* Gratitude message */}
        <div
          className="rounded-3xl p-5 shadow-card relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #FFF0E4 0%, #FFF8F2 100%)', border: '1.5px solid #FFD5B8' }}
        >
          {/* Decorative quote mark */}
          <span
            className="absolute top-3 right-4 text-6xl font-serif leading-none text-peach-200 pointer-events-none select-none"
            aria-hidden="true"
          >
            "
          </span>
          <div className="flex gap-1 mb-3" aria-label="5 star rating">
            {[1,2,3,4,5].map(i => <StarIcon key={i} />)}
          </div>
          <p className="text-gray-700 text-base leading-relaxed font-medium italic mb-4">
            "{quote}"
          </p>
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
              style={{ backgroundColor: request.avatarColor }}
            >
              {request.avatar}
            </div>
            <span className="text-gray-500 text-sm font-medium">— {request.name}</span>
          </div>
        </div>

        {/* AI Summary */}
        <div className="bg-white rounded-3xl shadow-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-xl bg-sage-100 flex items-center justify-center" aria-hidden="true">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#5C9278" strokeWidth="2.2" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="text-xs text-sage-600 font-semibold uppercase tracking-wide">Call summary</p>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl shadow-card p-4 text-center">
            <p className="text-2xl font-bold text-peach-500 mb-1">{request.time} min</p>
            <p className="text-xs text-gray-400 font-medium">Time given</p>
          </div>
          <div className="bg-white rounded-2xl shadow-card p-4 text-center">
            <p className="text-2xl font-bold text-sage-500 mb-1">1</p>
            <p className="text-xs text-gray-400 font-medium">Life touched</p>
          </div>
        </div>

        {/* Done button */}
        <button
          onClick={onDone}
          className="w-full bg-gradient-to-r from-peach-500 to-peach-400 text-white font-bold text-lg py-4 rounded-3xl shadow-float btn-press mt-2"
          style={{ minHeight: '60px' }}
        >
          Done
        </button>

        <p className="text-center text-xs text-gray-300 pb-4">
          Your streak has been updated. Thank you, {request.name[0] + request.name.slice(1).toLowerCase()}.
        </p>
      </div>
    </div>
  )
}
