# Small Matters

A mobile-first web app that connects experienced people with those seeking real-world advice — one short call at a time.

## What it is

Small Matters is a prototype for a mentorship platform aimed at retirees and experienced professionals who want to share their knowledge. Users get matched with people asking questions in areas they know well (career, finance, life decisions), and connect via short 10–15 minute calls.

**Key flows:**
- **Onboarding** — a conversational chat that builds a mentor profile (background, expertise, availability)
- **Home feed** — incoming requests matched to the mentor's experience, with accept/pass actions
- **Detail & Call** — request details, then a simulated call screen
- **Post-call** — wrap-up and impact logging
- **Impact tab** — gratitude messages and weekly activity stats

## Tech stack

- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

```bash
npm run build    # production build → dist/
npm run preview  # preview the build locally
```

## Project structure

```
src/
  screens/
    OnboardingScreen.jsx   # conversational onboarding chat
    HomeScreen.jsx         # request feed
    DetailScreen.jsx       # request detail view
    CallScreen.jsx         # in-call screen
    PostCallScreen.jsx     # post-call summary
    ImpactScreen.jsx       # impact dashboard
  components/
    RequestCard.jsx        # swipeable request card
    BottomNav.jsx          # tab bar
    AIAssistant.jsx        # floating AI coach overlay
  data/
    requests.js            # mock data (requests, users, activity)
  App.jsx                  # root with screen routing and state
  main.jsx
  index.css
```
