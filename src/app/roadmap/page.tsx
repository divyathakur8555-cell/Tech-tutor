import Link from "next/link";
import {
  Code2,
  Globe,
  Database,
  Rocket,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const stages = [
  {
    title: "Programming Fundamentals",
    description:
      "Understand variables, data types, conditions, loops and functions.",
    icon: Code2,
    topics: ["Variables", "Data Types", "Loops", "Functions"],
  },
  {
    title: "Web Development",
    description:
      "Learn how to create interactive websites using modern technologies.",
    icon: Globe,
    topics: ["HTML", "CSS", "JavaScript", "React"],
  },
  {
    title: "Backend Development",
    description: "Understand APIs, databases and server-side programming.",
    icon: Database,
    topics: ["Node.js", "REST APIs", "SQL", "Authentication"],
  },
  {
    title: "Real-World Projects",
    description:
      "Apply your skills by developing and deploying complete applications.",
    icon: Rocket,
    topics: ["Portfolio", "Projects", "GitHub", "Deployment"],
  },
];

export default function RoadmapPage() {
  return (
    <main className="container-page min-h-screen py-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
          Your learning journey
        </p>

        <h1 className="mt-3 text-4xl font-extrabold text-slate-900">
          Technology Learning Roadmap
        </h1>

        <p className="mt-4 leading-7 text-slate-500">
          Follow these stages to develop your programming skills step by step.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-3xl space-y-6">
        {stages.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div key={stage.title} className="card relative p-6 sm:p-8">
              <div className="flex flex-wrap items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                  <Icon size={28} />
                </div>

                <div className="flex-1">
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-700">
                    STAGE {index + 1}
                  </span>

                  <h2 className="mt-2 text-xl font-extrabold text-slate-900">
                    {stage.title}
                  </h2>

                  <p className="mt-2 text-sm leading-7 text-slate-500">
                    {stage.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {stage.topics.map((topic) => (
                      <span
                        key={topic}
                        className="rounded-full bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <CheckCircle2 className="text-teal-600" size={22} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-10 max-w-3xl rounded-3xl bg-gradient-to-r from-sky-700 to-teal-700 p-8 text-white">
        <h2 className="text-2xl font-extrabold">Ready to start?</h2>

        <p className="mt-2 text-sky-100">
          Begin your journey and build your future with TechTutor.
        </p>

        <Link
          href="/dashboard"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-sky-700"
        >
          Go to Dashboard
          <ArrowRight size={17} />
        </Link>
      </div>
    </main>
  );
}
