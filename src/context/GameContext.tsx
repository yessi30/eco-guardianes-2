import React, { createContext, useContext, useState, ReactNode } from 'react';
import { STAR_DRAWING_REWARDS } from '@/lib/starDrawingRewards';

interface StudentSession {
  name: string;
  totalScore: number;
  achievements: string[];
  completedLevels: string[];
  requestedDrawings: string[];
  starHistory: StarHistoryEntry[];
}

interface StarHistoryEntry {
  id: string;
  amount: number;
  source: string;
  detail: string;
  timestamp: number;
}

interface GameState {
  role: 'estudiante' | 'profesor' | null;
  playerName: string;
  totalScore: number;
  achievements: string[];
  completedLevels: string[];
  requestedDrawings: string[];
  starHistory: StarHistoryEntry[];
}

interface GameContextType {
  state: GameState;
  studentSessions: StudentSession[];
  setRole: (role: 'estudiante' | 'profesor') => void;
  setPlayerName: (name: string) => void;
  addScore: (points: number, source?: string, detail?: string) => void;
  addAchievement: (id: string) => void;
  completeLevel: (id: string) => void;
  requestDrawingReward: (drawingId: string, cost: number, drawingName?: string) => boolean;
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
    return parsed
      .filter((s) => typeof s?.name === 'string' && s.name.trim().length > 0)
      .map((session) => ({
        ...session,
        requestedDrawings: Array.isArray(session.requestedDrawings) ? session.requestedDrawings : [],
        starHistory: Array.isArray(session.starHistory)
          ? session.starHistory.map((entry: Partial<StarHistoryEntry>) => {
              const amount = typeof entry.amount === 'number' ? entry.amount : 0;
              const fallbackSource = amount >= 0 ? 'Juego' : 'Canje de dibujo';
              const fallbackDetail = amount >= 0 ? 'Estrellas ganadas en actividad' : 'Estrellas usadas en canje';
              return {
                id: entry.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                amount,
                source: entry.source && entry.source.trim() ? entry.source : fallbackSource,
                detail: entry.detail && entry.detail.trim() ? entry.detail : fallbackDetail,
                timestamp: typeof entry.timestamp === 'number' ? entry.timestamp : Date.now(),
              };
            })
          : [],
      }));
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
    requestedDrawings: nextState.requestedDrawings,
    starHistory: nextState.starHistory,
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
  requestedDrawings: [],
  starHistory: [],
};

function createStarHistoryEntry(amount: number, source: string, detail: string): StarHistoryEntry {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    amount,
    source,
    detail,
    timestamp: Date.now(),
  };
}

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
          requestedDrawings: [],
          starHistory: [],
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
        requestedDrawings: existingSession.requestedDrawings ?? [],
        starHistory: existingSession.starHistory ?? [],
      };
    });
  };
  const addScore = (points: number, source = 'Actividad', detail = 'Cambio de estrellas') =>
    setState((s) => {
      const historyEntry = createStarHistoryEntry(points, source, detail);
      const nextState = {
        ...s,
        totalScore: s.totalScore + points,
        starHistory: [historyEntry, ...s.starHistory],
      };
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

  const requestDrawingReward = (drawingId: string, cost: number, drawingName?: string) => {
    let wasRequested = false;

    setState((s) => {
      if (s.totalScore < cost || s.requestedDrawings.includes(drawingId)) {
        return s;
      }

      wasRequested = true;
      const rewardName =
        drawingName ??
        STAR_DRAWING_REWARDS.find((reward) => reward.id === drawingId)?.name ??
        drawingId;
      const historyEntry = createStarHistoryEntry(
        -cost,
        'Premios por estrellas',
        `Canjeado en dibujo: ${rewardName}`,
      );
      const nextState = {
        ...s,
        totalScore: s.totalScore - cost,
        requestedDrawings: [...s.requestedDrawings, drawingId],
        starHistory: [historyEntry, ...s.starHistory],
      };
      const updatedSessions = upsertStudentSession(nextState, studentSessions);
      setStudentSessions(updatedSessions);
      saveStudentSessions(updatedSessions);
      return nextState;
    });

    return wasRequested;
  };
  const resetGame = () => setState(initialState);

  return (
    <GameContext.Provider value={{ state, studentSessions, setRole, setPlayerName, addScore, addAchievement, completeLevel, requestDrawingReward, resetGame }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
};
