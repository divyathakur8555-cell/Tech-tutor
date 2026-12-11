
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mic,
  MicOff,
  Video,
  VideoOff,
  MonitorUp,
  PhoneOff,
  Send,
  Code2,
  Users,
  MessageCircle,
  Copy,
  ArrowLeft,
} from "lucide-react";

type Message = {
  id: number;
  sender: string;
  text: string;
};

export default function SessionPage() {
  const [mic, setMic] = useState(true);
  const [camera, setCamera] = useState(true);
  const [sharing, setSharing] = useState(false);
  const [ended, setEnded] = useState(false);
  const [code, setCode] = useState(
    'function greet(name) {\n  return "Hello, " + name;\n}\n\nconsole.log(greet("TechTutor"));\n'
  );
  const [language, setLanguage] = useState("javascript");
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: "TechTutor",
      text: "Welcome to your coding classroom! What shall we build today?",
    },
  ]);

  function sendMessage(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;

    setMessages((previous) => [
      ...previous,
      {
        id: Date.now(),
        sender: "You",
        text: message.trim(),
      },
    ]);

    setMessage("");
  }

  function endSession() {
    setEnded(true);
  }

  if (ended) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center px-5">
        <div className="max-w-md rounded-3xl border border-sky-100 bg-white p-9 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-700">
            <PhoneOff size={30} />
          </div>
          <h1 className="mt-5 text-2xl font-extrabold text-slate-900">
            Classroom closed
          </h1>
          <p className="mt-3 text-slate-500">
            This demo classroom has been closed in your browser.
          </p>
          <Link href="/dashboard" className="btn-primary mt-7">
            Return to Dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-3 py-5 text-white sm:px-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <Link
              href="/dashboard"
              className="mb-3 inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"
            >
              <ArrowLeft size={16} /> Dashboard
            </Link>
            <h1 className="text-2xl font-extrabold">Coding Classroom</h1>
            <p className="mt-1 text-sm text-slate-400">
              Learn together. Build together.
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Demo session
          </div>
        </header>

        <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
          <div className="space-y-5">
            {/* VIDEO AREA */}
            <section className="grid gap-4 md:grid-cols-2">
              <div className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-sky-900 to-slate-800">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-sky-500/20 text-3xl font-extrabold text-sky-200">
                  M
                </div>
                <h2 className="mt-4 font-bold">Mentor</h2>
                <p className="mt-1 text-xs text-slate-400">Demo video tile</p>
                <span className="absolute bottom-4 left-4 rounded-lg bg-black/40 px-3 py-1 text-xs">
                  Mentor
                </span>
              </div>

              <div className="relative flex min-h-64 flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-teal-900 to-slate-800">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-500/20 text-3xl font-extrabold text-teal-200">
                  S
                </div>
                <h2 className="mt-4 font-bold">Student</h2>
                <p className="mt-1 text-xs text-slate-400">
                  {camera ? "Camera enabled (demo)" : "Camera disabled"}
                </p>
                <span className="absolute bottom-4 left-4 rounded-lg bg-black/40 px-3 py-1 text-xs">
                  You
                </span>
              </div>
            </section>

            {/* MEETING CONTROLS */}
            <section className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-4">
              <button
                onClick={() => setMic(!mic)}
                className={`rounded-xl p-4 transition ${
                  mic ? "bg-slate-700 hover:bg-slate-600" : "bg-red-600 hover:bg-red-700"
                }`}
                aria-label="Toggle microphone"
              >
                {mic ? <Mic size={21} /> : <MicOff size={21} />}
              </button>

              <button
                onClick={() => setCamera(!camera)}
                className={`rounded-xl p-4 transition ${
                  camera ? "bg-slate-700 hover:bg-slate-600" : "bg-red-600 hover:bg-red-700"
                }`}
                aria-label="Toggle camera"
              >
                {camera ? <Video size={21} /> : <VideoOff size={21} />}
              </button>

              <button
                onClick={() => setSharing(!sharing)}
                className={`rounded-xl p-4 transition ${
                  sharing ? "bg-sky-600" : "bg-slate-700 hover:bg-slate-600"
                }`}
                aria-label="Toggle screen sharing demo"
              >
                <MonitorUp size={21} />
              </button>

              <button
                onClick={endSession}
                className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-4 font-bold transition hover:bg-red-700"
              >
                <PhoneOff size={19} /> End Demo
              </button>
            </section>

            {sharing && (
              <p className="rounded-xl bg-sky-900/50 p-3 text-sm text-sky-200">
                Screen-sharing demo is enabled. Actual screen capture is not connected.
              </p>
            )}

            {/* CODE EDITOR */}
            <section className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700 p-4">
                <div className="flex items-center gap-2 font-bold">
                  <Code2 className="text-sky-400" size={20} />
                  Collaborative Code Space
                </div>

                <select
                  value={language}
                  onChange={(event) => setLanguage(event.target.value)}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-white outline-none"
                >
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="python">Python</option>
                  <option value="html">HTML</option>
                  <option value="css">CSS</option>
                </select>
              </div>

              <div className="p-4">
                <div className="mb-3 flex items-center gap-2 text-xs text-slate-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  main.{language === "javascript" ? "js" : language === "typescript" ? "ts" : language}
                </div>

                <textarea
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  spellCheck={false}
                  className="min-h-72 w-full resize-y rounded-xl border border-slate-700 bg-slate-950 p-5 font-mono text-sm leading-7 text-emerald-200 outline-none focus:border-sky-500"
                  aria-label="Coding editor"
                />

                <p className="mt-3 text-xs text-slate-500">
                  This is a local demo editor. Real-time collaboration and code execution are not connected.
                </p>
              </div>
            </section>
          </div>

          {/* CHAT PANEL */}
          <aside className="flex min-h-[600px] flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-700 p-5">
              <div>
                <h2 className="flex items-center gap-2 font-bold">
                  <MessageCircle className="text-sky-400" size={19} />
                  Session Chat
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Local demo messages
                </p>
              </div>
              <Users className="text-slate-400" size={21} />
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto p-4">
              {messages.map((item) => (
                <div key={item.id}>
                  <p className="mb-1 text-xs font-bold text-sky-400">
                    {item.sender}
                  </p>
                  <div className="rounded-xl bg-slate-800 p-3 text-sm leading-6 text-slate-200">
                    {item.text}
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={sendMessage} className="border-t border-slate-700 p-4">
              <div className="flex gap-2">
                <input
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write a message..."
                  className="min-w-0 flex-1 rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-500 focus:border-sky-500"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="rounded-xl bg-sky-600 p-3 text-white transition hover:bg-sky-700"
                >
                  <Send size={19} />
                </button>
              </div>
            </form>
          </aside>
        </div>
      </div>
    </main>
  );
}
