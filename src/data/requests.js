export const REQUESTS = [
  {
    id: 1,
    name: 'Maria',
    age: 28,
    avatar: 'M',
    avatarColor: '#7BA7D4',
    ask: 'Career pivot advice',
    description:
      "I'm leaving teaching after 5 years to move into tech. I've been learning to code on evenings and just landed my first interview at a startup. It all feels very real now and I want to make sure I'm presenting myself well.",
    hoping:
      'Tips on framing my teaching background as a strength for tech roles, and whether to be upfront that I\'m still learning.',
    time: 10,
    tag: 'Career',
  },
  {
    id: 2,
    name: 'James',
    age: 22,
    avatar: 'J',
    avatarColor: '#8DB5A0',
    ask: 'First job negotiation',
    description:
      "I just got my first real offer after graduating — I'm thrilled but also completely lost. I don't know if the salary is fair, how to even start a negotiation conversation, or whether trying to negotiate might cost me the job.",
    hoping:
      'Whether to negotiate, how to approach it professionally, and what a realistic ask looks like for a junior position.',
    time: 10,
    tag: 'Career',
  },
  {
    id: 3,
    name: 'Priya',
    age: 34,
    avatar: 'P',
    avatarColor: '#C4A7D4',
    ask: 'Retirement planning basics',
    description:
      "I'm 34 and honestly embarrassed I haven't started saving for retirement yet. My company just introduced a 401k and I have no idea where to begin — which funds, how much to contribute, or how to even think about this.",
    hoping:
      'A clear, simple starting point — what to set up first, what funds to pick, and how to build a habit of contributing.',
    time: 15,
    tag: 'Finance',
  },
  {
    id: 4,
    name: 'Alex',
    age: 31,
    avatar: 'A',
    avatarColor: '#D4A78D',
    ask: 'Managing a difficult coworker',
    description:
      "There's a teammate who consistently undermines my ideas in meetings and takes credit for work we've done together. My manager doesn't seem to notice and a direct conversation with this person got awkward fast.",
    hoping:
      'Perspective from someone with real management experience — am I approaching this wrong? What would you do?',
    time: 10,
    tag: 'Life Advice',
  },
]

export const TAG_STYLES = {
  Career:     { bg: '#EBF4FF', text: '#2563EB', dot: '#60A5FA' },
  Finance:    { bg: '#ECFDF5', text: '#059669', dot: '#34D399' },
  Tech:       { bg: '#FFFBEB', text: '#D97706', dot: '#FCD34D' },
  'Life Advice': { bg: '#F5F3FF', text: '#7C3AED', dot: '#A78BFA' },
}

export const GRATITUDE_MESSAGES = [
  {
    id: 1,
    name: 'Sarah',
    initials: 'S',
    avatarColor: '#7BA7D4',
    message:
      "Thank you so much — I got the job! Your advice about framing my career gaps honestly really made the difference. I referenced what you said in the interview.",
    date: '2 days ago',
    tag: 'Career',
  },
  {
    id: 2,
    name: 'David',
    initials: 'D',
    avatarColor: '#8DB5A0',
    message:
      "That 15 minutes changed how I think about money completely. I opened my IRA the very next day. Thank you for making it feel simple and not overwhelming.",
    date: '1 week ago',
    tag: 'Finance',
  },
  {
    id: 3,
    name: 'Keiko',
    initials: 'K',
    avatarColor: '#D4A78D',
    message:
      "I was so nervous before that call. You were calm and warm and exactly what I needed. I feel so much more confident going into next week.",
    date: '2 weeks ago',
    tag: 'Life Advice',
  },
  {
    id: 4,
    name: 'Marcus',
    initials: 'M',
    avatarColor: '#C4A7D4',
    message:
      "Incredible to get advice from someone who's actually lived through it. The perspective you gave me on long-term investing was something I couldn't find anywhere online.",
    date: '3 weeks ago',
    tag: 'Finance',
  },
]

export const WEEKLY_ACTIVITY = [
  { day: 'Mon', calls: 1 },
  { day: 'Tue', calls: 2 },
  { day: 'Wed', calls: 0 },
  { day: 'Thu', calls: 3 },
  { day: 'Fri', calls: 1 },
  { day: 'Sat', calls: 2 },
  { day: 'Sun', calls: 0 },
]

export const AI_SUGGESTIONS = [
  'Ask about their timeline — when do they need to decide?',
  "Reflect back what they said — it shows you're listening.",
  'Share a specific story from your experience.',
  "Ask what's held them back from acting sooner.",
  'What outcome would feel like success to them?',
  'Check in — does this answer their actual question?',
]

export const USER = {
  name: 'Robert',
  role: 'Retired Marketing Director',
  streak: 3,
  totalHelped: 47,
  totalHours: 12,
}
