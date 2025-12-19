type Session = {
  duration: number;
  equipment: string[];
};

type UserSession = {
  user: number;
} & Session;

export type { UserSession };

/**
 * @param {Array<{user: number, duration: number, equipment: Array<string>}>} sessions
 * @return {Array}
 */
export default function mergeData(sessions: UserSession[]): UserSession[] {
  return Array.from(
    sessions
      .reduce((acc, session) => {
        const existing = acc.get(session.user);
        if (existing) {
          acc.set(session.user, mergeSessions(session, existing));
        } else {
          acc.set(session.user, session);
        }
        return acc;
      }, new Map<number, UserSession>())
      .values()
  );
}

function mergeSessions(a: UserSession, b: UserSession) {
  return {
    user: a.user,
    duration: a.duration + b.duration,
    equipment: mergeEquipment(a.equipment, b.equipment),
  };
}

function mergeEquipment(a: string[], b: string[]) {
  return Array.from(new Set([...a, ...b])).sort();
}
