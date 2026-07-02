import { DIAGNOSTICO_STORAGE_KEY, diagnosticoSteps } from "@/config/diagnostico";
import type { DiagnosticoState } from "@/types/diagnostico";

type Listener = () => void;

function createEmptyState(): DiagnosticoState {
  return { stepIndex: 0, answers: {} };
}

function readFromStorage(): DiagnosticoState {
  if (typeof window === "undefined") return createEmptyState();
  try {
    const raw = window.localStorage.getItem(DIAGNOSTICO_STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw) as DiagnosticoState;
    if (
      typeof parsed.stepIndex !== "number" ||
      parsed.stepIndex < 0 ||
      parsed.stepIndex >= diagnosticoSteps.length
    ) {
      return createEmptyState();
    }
    return { stepIndex: parsed.stepIndex, answers: parsed.answers ?? {}, completedAt: parsed.completedAt };
  } catch {
    return createEmptyState();
  }
}

const SERVER_SNAPSHOT: DiagnosticoState = createEmptyState();

let snapshot: DiagnosticoState | null = null;
const listeners = new Set<Listener>();

function notify() {
  listeners.forEach((listener) => listener());
}

export const diagnosticoStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot(): DiagnosticoState {
    if (snapshot === null) snapshot = readFromStorage();
    return snapshot;
  },
  getServerSnapshot(): DiagnosticoState {
    return SERVER_SNAPSHOT;
  },
  set(state: DiagnosticoState) {
    snapshot = state;
    if (typeof window !== "undefined") {
      window.localStorage.setItem(DIAGNOSTICO_STORAGE_KEY, JSON.stringify(state));
    }
    notify();
  },
  reset() {
    snapshot = createEmptyState();
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(DIAGNOSTICO_STORAGE_KEY);
    }
    notify();
  },
};
