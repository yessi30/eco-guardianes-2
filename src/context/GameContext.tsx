import React, { createContext, useContext, useState, ReactNode } from 'react';

interface StudentSession {
  name: string;
  totalScore: number;
  achievements: string[];
  completedLevels: string[];
}

interface GameState {
  role: 'estudiante' | 'profesor' | null;
  playerName: string;
  totalScore: number;
  achievements: string[];
  completedLevels: string[];
}

interface GameContextType {
  state: GameState;
  studentSessions: StudentSession[];
  setRole: (role: 'estudiante' | 'profesor') => void;
  setPlayerName: (name: string) => void;
  addScore: (points: number) => void;
  addAchievement: (id: string) => void;
  completeLevel: (id: string) => void;
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);
const STUDENT_SESSIONS_STORAGE_KEY = 'eco-guardians-student-sessions';

function loadStudentSessions(): StudentSession[] {
  try {
    const raw = localStorage.getItem(STUDENT_SESSIONS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StudentSession[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((s) => typeof s?.name === 'string' && s.name.trim().length > 0);
  } catch {
    return [];
  }
}

function saveStudentSessions(sessions: StudentSession[]) {
  localStorage.setItem(STUDENT_SESSIONS_STORAGE_KEY, JSON.stringify(sessions));
}

function upsertStudentSession(nextState: GameState, sessions: StudentSession[]): StudentSession[] {
  if (nextState.role !== 'estudiante' || !nextState.playerName.trim()) return sessions;

  const normalizedName = nextState.playerName.trim();
  const nextSession: StudentSession = {
    name: normalizedName,
    totalScore: nextState.totalScore,
    achievements: nextState.achievements,
    completedLevels: nextState.completedLevels,
  };

  const existingIndex = sessions.findIndex((s) => s.name.toLowerCase() === normalizedName.toLowerCase());
  if (existingIndex === -1) {
    return [...sessions, nextSession];
  }

  const updated = [...sessions];
  updated[existingIndex] = nextSession;
  return updated;
}

const initialState: GameState = {
  role: null,
  playerName: '',
  totalScore: 0,
  achievements: [],
  completedLevels: [],
};

export const GameProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<GameState>(initialState);
  const [studentSessions, setStudentSessions] = useState<StudentSession[]>(() => loadStudentSessions());

  const setRole = (role: 'estudiante' | 'profesor') =>
    setState(s => ({ ...s, role }));
  const setPlayerName = (name: string) => {
    const normalizedName = name.trim();

    setState((s) => {
      if (s.role !== 'estudiante') {
        return { ...s, playerName: normalizedName };
      }

      const existingSession = studentSessions.find((session) => session.name.toLowerCase() === normalizedName.toLowerCase());
      if (!existingSession) {
        const nextState = {
          ...s,
          playerName: normalizedName,
          totalScore: 0,
          achievements: [],
          completedLevels: [],
        };
        const updatedSessions = upsertStudentSession(nextState, studentSessions);
        setStudentSessions(updatedSessions);
        saveStudentSessions(updatedSessions);
        return nextState;
      }

      return {
        ...s,
        playerName: existingSession.name,
        totalScore: existingSession.totalScore,
        achievements: existingSession.achievements,
        completedLevels: existingSession.completedLevels,
      };
    });
  };
  const addScore = (points: number) =>
    setState((s) => {
      const nextState = { ...s, totalScore: s.totalScore + points };
      const updatedSessions = upsertStudentSession(nextState, studentSessions);
      setStudentSessions(updatedSessions);
      saveStudentSessions(updatedSessions);
      return nextState;
    });
  const addAchievement = (id: string) =>
    setState((s) => {
      if (s.achievements.includes(id)) return s;
      const nextState = { ...s, achievements: [...s.achievements, id] };
      const updatedSessions = upsertStudentSession(nextState, studentSessions);
      setStudentSessions(updatedSessions);
      saveStudentSessions(updatedSessions);
      return nextState;
    });
  const completeLevel = (id: string) =>
    setState((s) => {
      if (s.completedLevels.includes(id)) return s;
      const nextState = { ...s, completedLevels: [...s.completedLevels, id] };
      const updatedSessions = upsertStudentSession(nextState, studentSessions);
      setStudentSessions(updatedSessions);
      saveStudentSessions(updatedSessions);
      return nextState;
    });
  const resetGame = () => setState(initialState);

  return (
    <GameContext.Provider value={{ state, studentSessions, setRole, setPlayerName, addScore, addAchievement, completeLevel, resetGame }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
};
