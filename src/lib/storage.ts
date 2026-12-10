import type { ChatMessage, Session, User } from "./types";
const USER_KEY = "techtutor_user", SESSIONS_KEY = "techtutor_sessions", CHAT_KEY = "techtutor_chat", CODE_KEY = "techtutor_code";
const inBrowser = () => typeof window !== "undefined";
export function getUser(): User | null { if (!inBrowser()) return null; const v=localStorage.getItem(USER_KEY); return v ? JSON.parse(v) as User : null; }
export function saveUser(user: User) { if (inBrowser()) localStorage.setItem(USER_KEY,JSON.stringify(user)); }
export function clearUser() { if (inBrowser()) localStorage.removeItem(USER_KEY); }
export function getSessions(): Session[] { if (!inBrowser()) return []; return JSON.parse(localStorage.getItem(SESSIONS_KEY)||"[]") as Session[]; }
export function saveSession(s: Session) { if (inBrowser()) localStorage.setItem(SESSIONS_KEY,JSON.stringify([s,...getSessions()])); }
export function getMessages(): ChatMessage[] { if (!inBrowser()) return []; return JSON.parse(localStorage.getItem(CHAT_KEY)||"[]") as ChatMessage[]; }
export function saveMessage(m: ChatMessage) { if (inBrowser()) localStorage.setItem(CHAT_KEY,JSON.stringify([...getMessages(),m])); }
export function getCode() { if (!inBrowser()) return "// Welcome to TechTutor!\n// Write your practice code here.\n"; return localStorage.getItem(CODE_KEY)||"// Welcome to TechTutor!\n// Write your practice code here.\n"; }
export function saveCode(code: string) { if (inBrowser()) localStorage.setItem(CODE_KEY,code); }
