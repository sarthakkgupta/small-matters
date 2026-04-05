import React, { useState } from 'react'
import OnboardingScreen from './screens/OnboardingScreen.jsx'
import HomeScreen from './screens/HomeScreen.jsx'
import DetailScreen from './screens/DetailScreen.jsx'
import CallScreen from './screens/CallScreen.jsx'
import PostCallScreen from './screens/PostCallScreen.jsx'
import ImpactScreen from './screens/ImpactScreen.jsx'
import BottomNav from './components/BottomNav.jsx'
import AIAssistant from './components/AIAssistant.jsx'
import { REQUESTS } from './data/requests.js'

const NAV_SCREENS = ['home', 'impact']
const STATUS_BAR_LIGHT = ['onboarding', 'home', 'impact', 'detail', 'postcall']

export default function App() {
  const [screen, setScreen] = useState('onboarding')
  const [activeTab, setActiveTab] = useState('home')
  const [selected, setSelected] = useState(null)
  const [requests, setRequests] = useState(REQUESTS)
  const [userProfile, setUserProfile] = useState(null)

  // ── Handlers ─────────────────────────────────────────────────────────────

  function handleOnboardingComplete(profile) {
    setUserProfile(profile)
    setScreen('home')
  }

  function handleAccept(request) {
    setSelected(request)
    setScreen('detail')
  }

  function handlePass(request) {
    setRequests(prev => prev.filter(r => r.id !== request.id))
  }

  function handleStartCall() {
    setScreen('call')
  }

  function handleEndCall() {
    setScreen('postcall')
  }

  function handleDone() {
    setRequests(prev => prev.filter(r => r.id !== selected.id))
    setSelected(null)
    setActiveTab('home')
    setScreen('home')
  }

  function handleTabChange(tab) {
    setActiveTab(tab)
    setScreen(tab === 'impact' ? 'impact' : 'home')
  }

  function handleBack() {
    setScreen('home')
    setActiveTab('home')
  }

  // ── Derived state ─────────────────────────────────────────────────────────

  const showNav = NAV_SCREENS.includes(screen)
  const showAssistant = screen !== 'onboarding'
  const statusBarDark = screen === 'call'

  // Merge profile name into USER data for HomeScreen
  const profileName = userProfile?.name || 'Robert'

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center">
      {/* Mobile frame */}
      <div
        className="relative w-full max-w-sm min-h-screen bg-cream-100 overflow-hidden"
        style={{ boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 8px 48px rgba(0,0,0,0.12)' }}
      >
        {/* iOS status bar */}
        <div
          className="absolute top-0 left-0 right-0 h-10 z-30 flex items-center justify-between px-5 pt-2"
          aria-hidden="true"
        >
          <span className={`text-[12px] font-semibold ${statusBarDark ? 'text-white/50' : 'text-gray-500'}`}>
            9:41
          </span>
          <div className="flex items-center gap-1.5">
            <svg width="17" height="11" viewBox="0 0 17 11" fill="none">
              <rect x="0" y="6" width="3" height="5" rx="0.8" fill={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} />
              <rect x="4.5" y="4" width="3" height="7" rx="0.8" fill={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} />
              <rect x="9" y="2" width="3" height="9" rx="0.8" fill={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} />
              <rect x="13.5" y="0" width="3" height="11" rx="0.8" fill={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} />
            </svg>
            <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
              <path d="M1 4.5C3.57 2.17 6.64 1 8 1c1.36 0 4.43 1.17 7 3.5" stroke={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} strokeWidth="1.4" strokeLinecap="round" />
              <path d="M3.5 7C5.08 5.67 6.54 5 8 5c1.46 0 2.92.67 4.5 2" stroke={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="8" cy="10.5" r="1.2" fill={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} />
            </svg>
            <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
              <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} strokeWidth="1" />
              <rect x="2" y="2" width="15" height="8" rx="1.5" fill={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} />
              <path d="M22.5 4v4" stroke={statusBarDark ? 'rgba(255,255,255,0.4)' : '#9CA3AF'} strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        {/* Screen content */}
        <div className="overflow-y-auto h-screen" style={{ WebkitOverflowScrolling: 'touch' }}>
          {screen === 'onboarding' && (
            <OnboardingScreen onComplete={handleOnboardingComplete} />
          )}

          {screen === 'home' && (
            <HomeScreen
              requests={requests}
              onAccept={handleAccept}
              onPass={handlePass}
              profileName={profileName}
            />
          )}

          {screen === 'detail' && selected && (
            <DetailScreen
              request={selected}
              onBack={handleBack}
              onStartCall={handleStartCall}
            />
          )}

          {screen === 'call' && selected && (
            <CallScreen
              request={selected}
              onEndCall={handleEndCall}
            />
          )}

          {screen === 'postcall' && selected && (
            <PostCallScreen
              request={selected}
              onDone={handleDone}
            />
          )}

          {screen === 'impact' && (
            <ImpactScreen userProfile={userProfile} />
          )}
        </div>

        {/* Bottom nav */}
        {showNav && (
          <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
        )}

        {/* AI Assistant — always available except during onboarding */}
        {showAssistant && (
          <AIAssistant currentScreen={screen} userProfile={userProfile} />
        )}
      </div>
    </div>
  )
}
