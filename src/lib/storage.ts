import type { ChatMessage, Session, User } from "./types";

const USER_KEY = "techtutor_user";
const SESSIONS_KEY = "techtutor_sessions";
const CHAT_KEY = "techtutor_chat";
const CODE_KEY = "techtutor_code";

const DEFAULT_CODE =
  "// Welcome to TechTutor!\n// Write your practice code here.\n";

const inBrowser = () => typeof window !== "undefined";

function readJson<T>(key: string, fallback: T): T {
  if (!inBrowser()) return fallback;

  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key: string, value: string) {
  if (!inBrowser()) return;

  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn("TechTutor could not save local data:", error);
  }
}

export function getUser(): User | null {
  return readJson<User | null>(USER_KEY, null);
}

export function saveUser(user: User) {
  writeStorage(USER_KEY, JSON.stringify(user));
}

export function clearUser() {
  if (!inBrowser()) return;

  try {
    window.localStorage.removeItem(USER_KEY);
  } catch {
    // Storage may be disabled.
  }
}

export function getSessions(): Session[] {
  const value = readJson<unknown>(SESSIONS_KEY, []);
  return Array.isArray(value) ? (value as Session[]) : [];
}

export function saveSession(session: Session) {
  writeStorage(SESSIONS_KEY, JSON.stringify([session, ...getSessions()]));
}

export function getMessages(): ChatMessage[] {
  const value = readJson<unknown>(CHAT_KEY, []);
  return Array.isArray(value) ? (value as ChatMessage[]) : [];
}

export function saveMessage(message: ChatMessage) {
  writeStorage(CHAT_KEY, JSON.stringify([...getMessages(), message]));
}

export function getCode(): string {
  if (!inBrowser()) return DEFAULT_CODE;

  try {
    return window.localStorage.getItem(CODE_KEY) || DEFAULT_CODE;
  } catch {
    return DEFAULT_CODE;
  }
}

export function saveCode(code: string) {
  writeStorage(CODE_KEY, code);
}
