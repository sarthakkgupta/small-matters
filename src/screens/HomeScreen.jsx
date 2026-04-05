import React from 'react'
import RequestCard from '../components/RequestCard.jsx'
import { USER } from '../data/requests.js'

function StreakWidget({ streak, name }) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
  return (
    <div className="bg-white rounded-3xl shadow-card p-4 mb-6">
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-xs text-gray-400 font-medium uppercase tracking-wide mb-0.5">
            Purpose Streak
          </p>
          <div className="flex items-center gap-2">
            <span className="flame text-2xl">🔥</span>
            <span className="text-2xl font-bold text-gray-800">{streak}</span>
            <span className="text-gray-400 font-medium text-sm">days this week</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 font-medium">Keep going,</p>
          <p className="text-sm font-semibold text-peach-500">{name}!</p>
        </div>
      </div>
      {/* Day dots */}
      <div className="flex gap-1.5">
        {days.map((d, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div
              className={`w-full h-1.5 rounded-full transition-colors ${
                i < streak ? 'bg-peach-400' : 'bg-cream-200'
              }`}
            />
            <span className="text-[10px] text-gray-300 font-medium">{d}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ConnectIllustration() {
  return (
    <svg viewBox="0 0 120 80" fill="none" className="w-28 h-auto opacity-90" aria-hidden="true">
      {/* Left person */}
      <circle cx="25" cy="22" r="10" fill="#FFE4CC" stroke="#FF9A72" strokeWidth="1.5" />
      <path d="M10 55c0-8.28 6.72-15 15-15h0c8.28 0 15 6.72 15 15" fill="#FFE8D6" stroke="#FF9A72" strokeWidth="1.5" strokeLinecap="round" />
      {/* Right person */}
      <circle cx="95" cy="22" r="10" fill="#C8E4D8" stroke="#7AAF97" strokeWidth="1.5" />
      <path d="M80 55c0-8.28 6.72-15 15-15h0c8.28 0 15 6.72 15 15" fill="#E8F4EF" stroke="#7AAF97" strokeWidth="1.5" strokeLinecap="round" />
      {/* Connection line */}
      <path d="M40 35 Q60 20 80 35" stroke="#FFB899" strokeWidth="1.5" strokeDasharray="3 3" strokeLinecap="round" />
      {/* Heart in middle */}
      <path d="M60 28 C60 28 55 23 55 20a5 5 0 0 1 10 0c0 3-5 8-5 8z" fill="#FF9A72" opacity="0.8" />
      {/* Speech bubble left */}
      <rect x="6" y="60" width="30" height="16" rx="4" fill="#FFF3E8" />
      <path d="M14 76 l-4 4 8-1z" fill="#FFF3E8" />
      <rect x="10" y="64" width="20" height="2" rx="1" fill="#FFB899" />
      <rect x="10" y="69" width="14" height="2" rx="1" fill="#FFB899" />
      {/* Speech bubble right */}
      <rect x="84" y="60" width="30" height="16" rx="4" fill="#E8F4EF" />
      <path d="M106 76 l4 4 -8-1z" fill="#E8F4EF" />
      <rect x="88" y="64" width="20" height="2" rx="1" fill="#A0CDB8" />
      <rect x="88" y="69" width="14" height="2" rx="1" fill="#A0CDB8" />
    </svg>
  )
}

export default function HomeScreen({ requests, onAccept, onPass, profileName }) {
  const staggerClasses = ['stagger-1', 'stagger-2', 'stagger-3', 'stagger-4']

  return (
    <div className="min-h-screen bg-cream-100 pb-28">
      {/* Header gradient */}
      <div
        className="pt-12 pb-8 px-5"
        style={{
          background: 'linear-gradient(160deg, #FFF0E0 0%, #FFF8F2 60%, #EEF6F2 100%)',
        }}
      >
        {/* Greeting */}
        <div className="flex items-start justify-between mb-6">
          <div className="screen-enter">
            <p className="text-gray-400 font-medium text-base mb-1">Good morning</p>
            <h1 className="text-3xl font-bold text-gray-800">
              {profileName || USER.name} <span className="wave" style={{ display: 'inline-block' }}>👋</span>
            </h1>
            <p className="text-gray-500 text-sm mt-1">{USER.role}</p>
          </div>
          {/* Avatar */}
          <div className="screen-enter stagger-1">
            <div className="w-14 h-14 rounded-3xl bg-gradient-to-br from-peach-300 to-peach-400 flex items-center justify-center shadow-card">
              <span className="text-white text-xl font-bold">{USER.name[0]}</span>
            </div>
          </div>
        </div>

        {/* Illustration + tagline */}
        <div className="flex items-center gap-4 bg-white rounded-3xl p-4 shadow-card screen-enter stagger-2">
          <ConnectIllustration />
          <div>
            <p className="text-[13px] text-gray-400 font-medium leading-relaxed">
              No app. Just a call.
            </p>
            <p className="text-[13px] font-semibold text-peach-500 leading-relaxed">
              AI handles the rest.
            </p>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">
              Someone is waiting for exactly what you know today.
            </p>
          </div>
        </div>
      </div>

      <div className="px-5">
        {/* Streak */}
        <div className="screen-enter stagger-2 -mt-2">
          <StreakWidget streak={USER.streak} name={profileName || USER.name} />
        </div>

        {/* Section header */}
        <div className="flex items-center justify-between mb-4 screen-enter stagger-3">
          <div>
            <h2 className="text-xl font-bold text-gray-800">People need your help</h2>
            <p className="text-sm text-gray-400 mt-0.5">Matched to your experience</p>
          </div>
          <span className="bg-peach-100 text-peach-500 text-xs font-bold px-3 py-1.5 rounded-full">
            {requests.length} waiting
          </span>
        </div>

        {/* Request cards */}
        <div className="flex flex-col gap-4">
          {requests.map((r, i) => (
            <RequestCard
              key={r.id}
              request={r}
              onAccept={onAccept}
              onPass={onPass}
              staggerClass={staggerClasses[i] || ''}
            />
          ))}
        </div>

        {/* Footer nudge */}
        <p className="text-center text-xs text-gray-300 mt-8 mb-2 screen-enter">
          Every call is 15 minutes or less. Your time matters.
        </p>
      </div>
    </div>
  )
}
