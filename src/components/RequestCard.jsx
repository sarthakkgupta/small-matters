import React from 'react'
import { TAG_STYLES } from '../data/requests.js'

function ClockIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" className="inline-block">
      <circle cx="12" cy="12" r="9" stroke="#9CA3AF" strokeWidth="1.8" />
      <path d="M12 7v5l3 3" stroke="#9CA3AF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export default function RequestCard({ request, onAccept, onPass, staggerClass }) {
  const tag = TAG_STYLES[request.tag] || TAG_STYLES['Life Advice']

  return (
    <div
      className={`bg-white rounded-3xl shadow-card p-5 screen-enter ${staggerClass}`}
      role="article"
      aria-label={`Help request from ${request.name}`}
    >
      {/* Header row */}
      <div className="flex items-start gap-3 mb-3">
        {/* Avatar */}
        <div
          className="w-11 h-11 rounded-2xl flex items-center justify-center text-white font-semibold text-lg flex-shrink-0"
          style={{ backgroundColor: request.avatarColor }}
          aria-hidden="true"
        >
          {request.avatar}
        </div>

        {/* Name + ask */}
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-400 font-medium mb-0.5">{request.name}, {request.age}</p>
          <p className="text-[17px] font-semibold text-gray-800 leading-snug">{request.ask}</p>
        </div>
      </div>

      {/* Meta row */}
      <div className="flex items-center gap-2 mb-4">
        <span className="flex items-center gap-1.5 text-xs text-gray-400 font-medium">
          <ClockIcon />
          {request.time} min
        </span>
        <span className="w-1 h-1 rounded-full bg-gray-200" aria-hidden="true" />
        <span
          className="text-xs font-semibold px-2.5 py-1 rounded-full"
          style={{ backgroundColor: tag.bg, color: tag.text }}
        >
          {request.tag}
        </span>
        <div className="flex-1" />
        <span className="inline-flex items-center gap-1.5">
          <span
            className="w-1.5 h-1.5 rounded-full pulse-badge"
            style={{ backgroundColor: '#FF9A72' }}
            aria-hidden="true"
          />
          <span className="text-xs text-peach-500 font-medium">New</span>
        </span>
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <button
          onClick={() => onAccept(request)}
          className="flex-1 bg-gradient-to-r from-peach-500 to-peach-400 text-white font-semibold text-base py-3 rounded-2xl shadow-sm btn-press hover:shadow-md transition-shadow"
          style={{ minHeight: '48px' }}
        >
          Accept
        </button>
        <button
          onClick={() => onPass(request)}
          className="flex-1 bg-cream-100 text-gray-500 font-semibold text-base py-3 rounded-2xl btn-press hover:bg-cream-200 transition-colors"
          style={{ minHeight: '48px' }}
        >
          Pass
        </button>
      </div>
    </div>
  )
}
