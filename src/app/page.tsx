import Link from "next/link";
import {
  ArrowRight,
  Code2,
  GraduationCap,
  Users,
  Video,
  BookOpen,
  CheckCircle2,
  Rocket,
  Laptop,
  Lightbulb,
} from "lucide-react";

import Footer from "@/components/Footer";

const features = [
  {
    icon: Users,
    title: "Expert Mentors",
    description:
      "Connect with experienced developers who guide you through your learning journey.",
  },
  {
    icon: Video,
    title: "Live Learning",
    description:
      "Attend interactive one-on-one sessions and learn directly from professionals.",
  },
  {
    icon: Code2,
    title: "Practical Coding",
    description:
      "Improve your programming skills by working on real-world projects.",
  },
  {
    icon: BookOpen,
    title: "Learning Roadmaps",
    description:
      "Follow structured learning paths to reach your technology goals.",
  },
];

const steps = [
  "Create your free account",
  "Choose your learning goals",
  "Connect with an expert mentor",
  "Start building real projects",
];

export default function HomePage() {
  return (
    <>
      <main>
        <section className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-teal-50">
          <div className="container-page grid min-h-[620px] items-center gap-12 py-20 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-700">
                <GraduationCap size={17} />
                Learn • Build • Grow
              </span>

              <h1 className="mt-7 text-5xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-6xl">
                Build your future with{" "}
                <span className="text-sky-600">TechTutor.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Learn programming, develop practical skills, and connect with
                experienced mentors who help turn your ideas into real projects.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/register"
                  className="flex items-center gap-2 rounded-xl bg-sky-600 px-7 py-4 font-bold text-white shadow-lg shadow-sky-100 transition hover:-translate-y-1 hover:bg-sky-700"
                >
                  Start Learning
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="/login"
                  className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold text-slate-700 transition hover:border-sky-300 hover:text-sky-700"
                >
                  Sign In
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-5 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-600" />
                  Practical learning
                </span>

                <span className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-teal-600" />
                  Expert guidance
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl" />

              <div className="relative rounded-[32px] border border-sky-100 bg-white p-6 shadow-2xl shadow-sky-100">
                <div className="rounded-3xl bg-gradient-to-br from-sky-700 to-teal-700 p-8 text-white">
                  <div className="flex items-center justify-between">
                    <div className="rounded-2xl bg-white/15 p-3">
                      <Code2 size={30} />
                    </div>

                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                      YOUR LEARNING SPACE
                    </span>
                  </div>

                  <h2 className="mt-10 text-3xl font-extrabold">
                    Think. Code. Create.
                  </h2>

                  <p className="mt-3 leading-7 text-sky-100">
                    Every expert was once a beginner. Start your journey today.
                  </p>

                  <div className="mt-10 grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white/10 p-4">
                      <Laptop size={23} />
                      <p className="mt-3 text-sm font-bold">Learn Coding</p>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4">
                      <Lightbulb size={23} />
                      <p className="mt-3 text-sm font-bold">Build Ideas</p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-4 rounded-2xl bg-sky-50 p-4">
                  <div className="rounded-xl bg-white p-3 text-sky-700">
                    <Rocket size={24} />
                  </div>

                  <div>
                    <p className="font-bold text-slate-800">
                      Your journey starts here
                    </p>

                    <p className="mt-1 text-sm text-slate-500">
                      Learn at your own pace.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="container-page py-20">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-teal-700">
              Why TechTutor?
            </span>

            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Everything you need to grow your tech skills
            </h2>

            <p className="mt-4 leading-7 text-slate-500">
              Learn with structure, practice with purpose, and get guidance
              whenever you need it.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  key={feature.title}
                  className="card group p-6 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white">
                    <Icon size={25} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-800">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container-page grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-teal-700">
                How it works
              </span>

              <h2 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
                Four simple steps to start learning
              </h2>

              <div className="mt-8 space-y-5">
                {steps.map((step, index) => (
                  <div key={step} className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 font-extrabold text-sky-700">
                      {index + 1}
                    </div>

                    <p className="font-semibold text-slate-700">{step}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-sky-700 to-teal-700 p-8 text-white sm:p-12">
              <GraduationCap size={42} />

              <h3 className="mt-7 text-3xl font-extrabold">
                Ready to level up?
              </h3>

              <p className="mt-4 leading-7 text-sky-100">
                Take the first step towards becoming a confident developer. Your
                next big idea starts with learning.
              </p>

              <Link
                href="/register"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-bold text-sky-700 transition hover:bg-sky-50"
              >
                Join TechTutor
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
