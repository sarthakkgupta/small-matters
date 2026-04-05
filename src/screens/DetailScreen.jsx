import React from 'react'
import { TAG_STYLES } from '../data/requests.js'

function BackIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d="M19 12H5M5 12l7 7M5 12l7-7" stroke="#374151" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function LightbulbIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M9 21h6M12 3a6 6 0 0 1 6 6c0 2.22-1.21 4.16-3 5.2V17H9v-2.8C7.21 13.16 6 11.22 6 9a6 6 0 0 1 6-6z" stroke="#F59E0B" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function MessageIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="white" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}

function PersonIllustration({ color }) {
  return (
    <svg viewBox="0 0 80 80" fill="none" className="w-full h-full" aria-hidden="true">
      <circle cx="40" cy="28" r="14" fill={color} opacity="0.3" />
      <circle cx="40" cy="26" r="10" fill={color} opacity="0.6" stroke={color} strokeWidth="1" />
      <path d="M18 66c0-12.15 9.85-22 22-22h0c12.15 0 22 9.85 22 22" fill={color} opacity="0.2" />
      <circle cx="40" cy="24" r="6" fill={color} />
      {/* smile */}
      <path d="M37 26 Q40 29 43 26" stroke="white" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>
  )
}

export default function DetailScreen({ request, onBack, onStartCall }) {
  const tag = TAG_STYLES[request.tag] || TAG_STYLES['Life Advice']

  return (
    <div className="min-h-screen bg-cream-100 pb-10 screen-slide">
      {/* Top bar */}
      <div
        className="pt-12 pb-6 px-5"
        style={{
          background: 'linear-gradient(160deg, #FFF0E0 0%, #FFF8F2 100%)',
        }}
      >
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 font-medium mb-6 btn-press -ml-1 p-1 rounded-xl"
          aria-label="Go back"
        >
          <BackIcon />
          <span className="text-sm">Back</span>
        </button>

        {/* Profile card */}
        <div className="flex items-center gap-4">
          <div
            className="w-20 h-20 rounded-3xl overflow-hidden flex-shrink-0 shadow-card"
            style={{ backgroundColor: request.avatarColor + '33' }}
          >
            <PersonIllustration color={request.avatarColor} />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <h1 className="text-2xl font-bold text-gray-800">{request.name}</h1>
              <span className="text-gray-400 font-medium">{request.age}</span>
            </div>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ backgroundColor: tag.bg, color: tag.text }}
            >
              {request.tag}
            </span>
            <div className="flex items-center gap-1.5 mt-2">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9" stroke="#9CA3AF" strokeWidth="1.8" />
                <path d="M12 7v5l3 3" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span className="text-xs text-gray-400">{request.time} min · matched to your expertise</span>
            </div>
          </div>
        </div>
      </div>

      <div className="px-5 mt-4 flex flex-col gap-4">
        {/* What they need */}
        <div className="bg-white rounded-3xl shadow-card p-5">
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wide mb-3">
            Their situation
          </p>
          <p className="text-base text-gray-700 leading-relaxed">{request.description}</p>
        </div>

        {/* What they're hoping for */}
        <div
          className="rounded-3xl p-5 shadow-card"
          style={{ background: 'linear-gradient(135deg, #FFFBEB 0%, #FFF8F2 100%)', border: '1px solid #FDE68A' }}
        >
          <div className="flex items-center gap-2 mb-3">
            <LightbulbIcon />
            <p className="text-xs text-amber-600 font-semibold uppercase tracking-wide">
              Hoping to learn
            </p>
          </div>
          <p className="text-base text-gray-700 leading-relaxed">{request.hoping}</p>
        </div>

        {/* Impact reminder */}
        <div className="bg-sage-100 rounded-3xl p-4 flex items-center gap-3">
          <span className="text-2xl" aria-hidden="true">💬</span>
          <p className="text-sm text-sage-600 font-medium leading-relaxed">
            Someone needed you today. This call could change how {request.name} thinks about their future.
          </p>
        </div>

        {/* CTA buttons */}
        <div className="flex flex-col gap-3 mt-2">
          <button
            onClick={onStartCall}
            className="w-full bg-gradient-to-r from-peach-500 to-peach-400 text-white font-bold text-lg py-4 rounded-3xl shadow-float btn-press flex items-center justify-center gap-3"
            style={{ minHeight: '60px' }}
          >
            <PhoneIcon />
            Start Call
          </button>
          <button
            className="w-full bg-white text-gray-600 font-semibold text-base py-4 rounded-3xl shadow-card btn-press flex items-center justify-center gap-2 border border-cream-200"
            style={{ minHeight: '56px' }}
          >
            <MessageIcon />
            Message First
          </button>
        </div>
      </div>
    </div>
  )
}
