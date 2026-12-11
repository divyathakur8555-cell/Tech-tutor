
import Link from "next/link";
import {
  MessageCircle,
  Video,
  Workflow,
  Rocket,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Code2,
  Clock,
  Database,
  Wifi,
  GitBranch,
} from "lucide-react";

const phases = [
  {
    days: "DAY 8–9",
    title: "Chat System",
    description: "Session-based communication between student and mentor.",
    icon: MessageCircle,
    features: [
      "Session-based chat",
      "Messages with timestamps",
      "Basic system messages",
    ],
    tasks: [
      "Socket chat events",
      "Store messages in database",
      "Build the UI chat panel",
    ],
    output: "Working chat inside a classroom session",
    color: "bg-sky-100 text-sky-700",
  },
  {
    days: "DAY 9–11",
    title: "Video Call (WebRTC)",
    description: "One-to-one live video communication.",
    icon: Video,
    features: [
      "1-on-1 video call",
      "Microphone toggle",
      "Camera toggle",
    ],
    tasks: [
      "Set up WebRTC peer connection",
      "Exchange SDP information",
      "Exchange ICE candidates",
      "Use Socket.IO for signaling",
    ],
    output: "Basic one-to-one video call working",
    color: "bg-teal-100 text-teal-700",
  },
  {
    days: "DAY 11–12",
    title: "Integration",
    description: "Connect the editor, chat, and video into one classroom.",
    icon: Workflow,
    features: [
      "Editor + Chat + Video",
      "Disconnect handling",
      "Reconnect logic",
      "Session cleanup",
    ],
    tasks: [
      "Handle browser refresh",
      "Handle users leaving mid-session",
      "Handle session timeout",
      "Manage connection states",
    ],
    output: "Complete classroom workflow",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    days: "DAY 13–14",
    title: "Deployment & Polish",
    description: "Prepare TechTutor for deployment and testing.",
    icon: Rocket,
    features: [
      "Responsive user interface",
      "Loading and error states",
      "Production configuration",
    ],
    tasks: [
      "Deploy frontend to Vercel",
      "Deploy backend to Railway or Render",
      "Configure environment variables",
      "Prepare GitHub repository",
      "Write project README",
    ],
    output: "Live application with GitHub repository and README",
    color: "bg-amber-100 text-amber-700",
  },
];

export default function RoadmapPage() {
  return (
    <div className="min-h-screen bg-[#F0F9FF] px-4 py-12">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-sky-100 px-4 py-2 text-sm font-bold text-sky-700">
            TECHTUTOR DEVELOPMENT PLAN
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-slate-800 md:text-5xl">
            Build the <span className="text-sky-600">Classroom</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-slate-600">
            A focused development plan for real-time coding sessions,
            communication, video calls, and deployment.
          </p>
        </div>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-sky-100 bg-white p-5">
            <MessageCircle className="mb-3 text-sky-600" />
            <h3 className="font-bold text-slate-800">Live Chat</h3>
            <p className="mt-1 text-sm text-slate-500">
              Session-based messaging
            </p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5">
            <Video className="mb-3 text-teal-600" />
            <h3 className="font-bold text-slate-800">Video Classroom</h3>
            <p className="mt-1 text-sm text-slate-500">
              One-to-one WebRTC calls
            </p>
          </div>
          <div className="rounded-2xl border border-sky-100 bg-white p-5">
            <Code2 className="mb-3 text-emerald-600" />
            <h3 className="font-bold text-slate-800">Coding Workspace</h3>
            <p className="mt-1 text-sm text-slate-500">
              Shared coding session
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {phases.map((phase) => {
            const Icon = phase.icon;

            return (
              <section
                key={phase.title}
                className="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:shadow-md md:p-8"
              >
                <div className="flex flex-wrap items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl ${phase.color}`}
                  >
                    <Icon size={27} />
                  </div>
                  <div>
                    <p className="text-xs font-extrabold tracking-widest text-sky-600">
                      {phase.days}
                    </p>
                    <h2 className="text-2xl font-extrabold text-slate-800">
                      {phase.title}
                    </h2>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600">
                  {phase.description}
                </p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="mb-3 font-bold text-slate-800">
                      Features
                    </h3>
                    <ul className="space-y-2">
                      {phase.features.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2
                            size={17}
                            className="mt-0.5 shrink-0 text-emerald-600"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-3 font-bold text-slate-800">
                      Development Tasks
                    </h3>
                    <ul className="space-y-2">
                      {phase.tasks.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <Code2
                            size={16}
                            className="mt-0.5 shrink-0 text-sky-600"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 rounded-xl bg-emerald-50 p-4">
                  <p className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                    <CheckCircle2 size={18} />
                    Expected Output
                  </p>
                  <p className="mt-1 text-sm text-emerald-700">
                    {phase.output}
                  </p>
                </div>
              </section>
            );
          })}
        </div>

        <section className="mt-10 rounded-3xl border border-amber-200 bg-amber-50 p-6 md:p-8">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-amber-600" size={25} />
            <h2 className="text-2xl font-extrabold text-slate-800">
              Scope Control
            </h2>
          </div>

          <p className="mt-2 text-sm text-slate-600">
            Keep the first version focused. These features are outside the
            initial classroom scope.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              "No session recording",
              "No group calls",
              "No screen sharing",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl bg-white p-3 text-sm font-semibold text-slate-700"
              >
                <XCircle size={18} className="text-rose-500" />
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-3xl border border-sky-200 bg-white p-6 md:p-8">
          <h2 className="text-2xl font-extrabold text-slate-800">
            Advanced Features
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Additional requirements from the extended project scope.
            These are not part of the basic classroom release.
          </p>

          <div className="mt-6 space-y-4">
            <div className="flex items-start gap-3 rounded-xl bg-rose-50 p-4">
              <XCircle className="mt-0.5 shrink-0 text-rose-500" />
              <div>
                <h3 className="font-bold text-slate-800">
                  Session Recordings
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Advanced feature — excluded from the initial version.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <h3 className="font-bold text-slate-800">
                  Code Execution Sandbox
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Advanced feature — planned for a later development phase.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-amber-50 p-4">
              <AlertTriangle className="mt-0.5 shrink-0 text-amber-600" />
              <div>
                <h3 className="font-bold text-slate-800">
                  AI Code Suggestions
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Advanced feature — planned for a later development phase.
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-10 rounded-3xl bg-gradient-to-r from-sky-600 to-teal-600 p-8 text-center text-white">
          <h2 className="text-2xl font-extrabold">
            Ready to enter the classroom?
          </h2>
          <p className="mt-2 text-sm text-sky-50">
            Open your coding workspace and continue building.
          </p>
          <Link
            href="/session"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-sky-700 transition hover:bg-sky-50"
          >
            <Code2 size={18} />
            Open Classroom
          </Link>
        </div>
      </div>
    </div>
  );
}
