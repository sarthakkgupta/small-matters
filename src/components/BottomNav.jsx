import React from 'react'

function HomeIcon({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M3 9.5L12 3L21 9.5V20C21 20.55 20.55 21 20 21H15V15H9V21H4C3.45 21 3 20.55 3 20V9.5Z"
        fill={active ? '#FF7C4D' : 'none'}
        stroke={active ? '#FF7C4D' : '#9CA3AF'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function HeartIcon({ active }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        fill={active ? '#FF7C4D' : 'none'}
        stroke={active ? '#FF7C4D' : '#9CA3AF'}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function BottomNav({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-sm bg-white border-t border-cream-200 px-6 pb-safe">
      <div className="flex items-center justify-around py-3">
        <button
          onClick={() => onTabChange('home')}
          className="flex flex-col items-center gap-1 min-w-[64px] py-1 btn-press"
          aria-label="Home"
        >
          <HomeIcon active={activeTab === 'home'} />
          <span
            className={`text-xs font-medium transition-colors ${
              activeTab === 'home' ? 'text-peach-500' : 'text-gray-400'
            }`}
          >
            Home
          </span>
        </button>

        <button
          onClick={() => onTabChange('impact')}
          className="flex flex-col items-center gap-1 min-w-[64px] py-1 btn-press"
          aria-label="Impact"
        >
          <HeartIcon active={activeTab === 'impact'} />
          <span
            className={`text-xs font-medium transition-colors ${
              activeTab === 'impact' ? 'text-peach-500' : 'text-gray-400'
            }`}
          >
            Impact
          </span>
        </button>
      </div>
      {/* iOS safe area spacer */}
      <div className="h-1" />
    </nav>
  )
}
