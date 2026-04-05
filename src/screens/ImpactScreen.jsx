import React from 'react'
import { GRATITUDE_MESSAGES, WEEKLY_ACTIVITY, TAG_STYLES, USER } from '../data/requests.js'

function StatCard({ value, label, color, emoji }) {
  return (
    <div className="bg-white rounded-3xl shadow-card p-4 flex flex-col items-center text-center screen-enter">
      <span className="text-2xl mb-1" aria-hidden="true">{emoji}</span>
      <p className="text-3xl font-bold mb-0.5" style={{ color }}>{value}</p>
      <p className="text-xs text-gray-400 font-medium leading-tight">{label}</p>
    </div>
  )
}

function ActivityChart({ data }) {
  const max = Math.max(...data.map(d => d.calls), 1)
  const today = new Date().getDay()
  const dayIndex = today === 0 ? 6 : today - 1

  return (
    <div className="bg-white rounded-3xl shadow-card p-5 screen-enter stagger-2">
      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-4">
        This week's activity
      </p>
      <div className="flex items-end gap-2 h-20">
        {data.map((d, i) => {
          const heightPct = max > 0 ? (d.calls / max) * 100 : 0
          const isToday = i === dayIndex
          return (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex items-end justify-center" style={{ height: '64px' }}>
                {d.calls > 0 ? (
                  <div
                    className={`w-full rounded-t-lg bar-animate`}
                    style={{
                      height: `${Math.max(heightPct, 12)}%`,
                      background: isToday
                        ? 'linear-gradient(180deg, #FF9A72 0%, #FF7C4D 100%)'
                        : 'linear-gradient(180deg, #FFD5B8 0%, #FFB899 100%)',
                      animationDelay: `${i * 0.06}s`,
                    }}
                    aria-label={`${d.day}: ${d.calls} call${d.calls !== 1 ? 's' : ''}`}
                  />
                ) : (
                  <div
                    className="w-full rounded-t-lg"
                    style={{ height: '6px', backgroundColor: '#F3F4F6' }}
                    aria-label={`${d.day}: no calls`}
                  />
                )}
              </div>
              <span
                className={`text-[11px] font-semibold ${
                  isToday ? 'text-peach-500' : 'text-gray-300'
                }`}
              >
                {d.day}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function GratitudeCard({ message, index }) {
  const tag = TAG_STYLES[message.tag] || TAG_STYLES['Life Advice']
  return (
    <div className={`bg-white rounded-3xl shadow-card p-5 screen-enter stagger-${(index % 4) + 1}`}>
      <div className="flex items-start gap-3">
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center text-white font-bold text-base flex-shrink-0"
          style={{ backgroundColor: message.avatarColor }}
        >
          {message.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1">
            <span className="font-semibold text-gray-800 text-sm">{message.name}</span>
            <span className="text-gray-300 text-xs">{message.date}</span>
          </div>
          <span
            className="text-[11px] font-semibold px-2 py-0.5 rounded-full inline-block mb-2"
            style={{ backgroundColor: tag.bg, color: tag.text }}
          >
            {message.tag}
          </span>
          <p className="text-gray-600 text-sm leading-relaxed">"{message.message}"</p>
        </div>
      </div>
    </div>
  )
}

function ImpactIllustration() {
  return (
    <svg viewBox="0 0 200 80" fill="none" className="w-full max-w-[220px]" aria-hidden="true">
      {/* Three people in a row */}
      {[30, 100, 170].map((cx, i) => (
        <g key={i}>
          <circle cx={cx} cy={22} r={9} fill={['#FFE4CC','#C8E4D8','#E8E0F0'][i]} stroke={['#FF9A72','#8DB5A0','#C4A7D4'][i]} strokeWidth="1.2" />
          <path d={`M${cx-13} 52c0-7 5.6-13 13-13s13 6 13 13`} fill={['#FFF0E4','#EEF7F3','#F3EFFB'][i]} stroke={['#FF9A72','#8DB5A0','#C4A7D4'][i]} strokeWidth="1.2" />
        </g>
      ))}
      {/* Connecting lines */}
      <path d="M39 35 Q65 25 91 35" stroke="#FFB899" strokeWidth="1" strokeDasharray="2 2" strokeLinecap="round" />
      <path d="M109 35 Q135 25 161 35" stroke="#A0CDB8" strokeWidth="1" strokeDasharray="2 2" strokeLinecap="round" />
      {/* Hearts */}
      <text x="62" y="28" fontSize="10" textAnchor="middle">💛</text>
      <text x="135" y="28" fontSize="10" textAnchor="middle">💚</text>
      {/* Labels */}
      <text x="30" y="68" fontSize="8" fill="#9CA3AF" textAnchor="middle">You</text>
      <text x="100" y="68" fontSize="8" fill="#9CA3AF" textAnchor="middle">Them</text>
      <text x="170" y="68" fontSize="8" fill="#9CA3AF" textAnchor="middle">Future</text>
    </svg>
  )
}

export default function ImpactScreen() {
  return (
    <div className="min-h-screen bg-cream-100 pb-28">
      {/* Header */}
      <div
        className="pt-12 pb-8 px-5 flex flex-col items-center text-center"
        style={{
          background: 'linear-gradient(160deg, #EEF6F2 0%, #FFF8F2 60%, #FFF0E0 100%)',
        }}
      >
        <div className="screen-enter">
          <h1 className="text-3xl font-bold text-gray-800 mb-1">Your Impact</h1>
          <p className="text-gray-400 text-sm">Every call leaves a mark.</p>
        </div>
        <div className="mt-6 screen-enter stagger-1">
          <ImpactIllustration />
        </div>
        <p className="text-sage-600 text-sm font-medium mt-4 screen-enter stagger-2 max-w-xs leading-relaxed">
          {USER.name}, your experience is a gift. Here's what it's meant to {USER.totalHelped} people.
        </p>
      </div>

      <div className="px-5 mt-2 flex flex-col gap-4">
        {/* Stats grid */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard value={USER.totalHelped} label="People helped" color="#FF7C4D" emoji="🤝" />
          <StatCard value={USER.totalHours} label="Hours given" color="#5C9278" emoji="⏱️" />
          <StatCard value={USER.streak} label="Day streak" color="#7C3AED" emoji="🔥" />
        </div>

        {/* Impact statement */}
        <div
          className="rounded-3xl p-5 screen-enter stagger-1"
          style={{ background: 'linear-gradient(135deg, #FFF0E4 0%, #EEF6F2 100%)', border: '1px solid #FFD5B8' }}
        >
          <p className="text-base text-gray-700 leading-relaxed font-medium text-center">
            "In the time most people spend watching TV, you've changed someone's career, helped someone start saving, and given someone the courage to speak up."
          </p>
        </div>

        {/* Activity chart */}
        <ActivityChart data={WEEKLY_ACTIVITY} />

        {/* Gratitude section */}
        <div className="screen-enter stagger-3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-gray-800">What they said</h2>
            <span className="bg-sage-100 text-sage-600 text-xs font-bold px-3 py-1.5 rounded-full">
              {GRATITUDE_MESSAGES.length} messages
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {GRATITUDE_MESSAGES.map((m, i) => (
            <GratitudeCard key={m.id} message={m} index={i} />
          ))}
        </div>

        <p className="text-center text-xs text-gray-300 mt-4 mb-2 screen-enter">
          Small matters. And so do you.
        </p>
      </div>
    </div>
  )
}
