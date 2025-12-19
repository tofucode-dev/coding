const sessions: Session[] = [
  { user: 8, duration: 50, equipment: ["bench"] },
  { user: 7, duration: 150, equipment: ["dumbbell", "kettlebell"] },
  { user: 1, duration: 10, equipment: ["barbell"] },
  { user: 7, duration: 100, equipment: ["bike", "kettlebell"] },
  { user: 7, duration: 200, equipment: ["bike"] },
  { user: 2, duration: 200, equipment: ["treadmill"] },
  { user: 2, duration: 200, equipment: ["bike"] },
];

const smallData = [
  { user: 8, duration: 50, equipment: ["bench"] },
  { user: 7, duration: 150, equipment: ["dumbbell", "kettlebell"] },
  { user: 1, duration: 10, equipment: ["barbell"] },
  { user: 7, duration: 100, equipment: ["bike", "kettlebell"] },
  { user: 7, duration: 200, equipment: ["bike"] },
  { user: 2, duration: 200, equipment: ["treadmill"] },
  { user: 2, duration: 200, equipment: ["bike"] },
];

type Session = {
    user: number
    duration: number
    equipment: string[]
  }
  
  type Options = {
    user?: number
    minDuration?: number
    equipment?: string[]
    merge?: boolean
  }
  
  export default function selectData(
    sessions: Session[],
    options: Options = {}
  ): Session[] {
    if (sessions.length === 0) return []
  
    const base = options.merge ? mergeData(sessions) : sessions
    return filterSessions(base, options)
  }
  
  function filterSessions(sessions: Session[], options: Options): Session[] {
    const { user, minDuration, equipment } = options
  
    return sessions.filter((s) => {
      if (user != null && s.user !== user) return false
      if (minDuration != null && s.duration < minDuration) return false
      if (equipment?.length && !s.equipment.some((e) => equipment.includes(e)))
        return false
      return true
    })
  }
  
  function mergeData(sessions: Session[]): Session[] {
    // count how many sessions each user has (to reproduce test ordering)
    const counts = new Map<number, number>()
    for (const s of sessions) {
      counts.set(s.user, (counts.get(s.user) ?? 0) + 1)
    }
  
    // merge by user, while tracking first-seen order
    const merged = new Map<number, Session>()
    const firstSeen: number[] = []
  
    for (const s of sessions) {
      if (!merged.has(s.user)) firstSeen.push(s.user)
  
      const existing = merged.get(s.user)
      if (existing) {
        merged.set(s.user, mergeSessions(existing, s))
      } else {
        merged.set(s.user, { ...s, equipment: [...s.equipment] })
      }
    }
  
    // ordering rule that matches your test:
    // singles first (in input first-seen order), then multi-session users (in input first-seen order)
    const singles: Session[] = []
    const multiples: Session[] = []
  
    for (const user of firstSeen) {
      const session = merged.get(user)!
      const count = counts.get(user) ?? 0
      ;(count === 1 ? singles : multiples).push(session)
    }
  
    return [...singles, ...multiples]
  }
  
  function mergeSessions(a: Session, b: Session): Session {
    if (a.user !== b.user) throw new Error("Cannot merge different users")
    return {
      user: a.user,
      duration: a.duration + b.duration,
      equipment: mergeEquipment(a.equipment, b.equipment),
    }
  }
  
  function mergeEquipment(a: string[], b: string[]): string[] {
    return Array.from(new Set([...a, ...b])).sort()
  }
  