
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Code2,
  Brain,
  Globe,
  Laptop,
  Video,
  BookOpen,
  Users,
  Trophy,
  Lightbulb,
  ArrowRight,
  X,
  CheckCircle,
  Sparkles,
  GraduationCap,
  Target,
  Rocket,
} from "lucide-react";

const topics = [
  {
    title: "Web Development",
    description: "Learn how to build beautiful websites and web applications.",
    icon: Globe,
    color: "bg-sky-100 text-sky-700",
    path: ["HTML & CSS", "JavaScript", "React", "Next.js", "Build a real project"],
  },
  {
    title: "Python Programming",
    description: "Start programming with one of the world's most popular languages.",
    icon: Code2,
    color: "bg-teal-100 text-teal-700",
    path: ["Python basics", "Variables & loops", "Functions", "OOP", "Build Python projects"],
  },
  {
    title: "Artificial Intelligence",
    description: "Explore AI, machine learning, and intelligent applications.",
    icon: Brain,
    color: "bg-emerald-100 text-emerald-700",
    path: ["AI fundamentals", "Python for AI", "Machine learning", "Neural networks", "AI projects"],
  },
  {
    title: "Computer Science",
    description: "Understand the foundations behind modern technology.",
    icon: Laptop,
    color: "bg-amber-100 text-amber-700",
    path: ["Computer fundamentals", "Data structures", "Algorithms", "Databases", "Problem solving"],
  },
];

const features = [
  {
    title: "Live Mentoring",
    description: "Learn directly from experienced mentors.",
    detail: "Book one-on-one sessions, ask questions, share your screen, and get personal guidance from a mentor.",
    icon: Video,
    link: "/booking",
  },
  {
    title: "Coding Practice",
    description: "Improve your skills by solving coding challenges.",
    detail: "Practice programming problems, understand solutions, and build confidence through regular coding exercises.",
    icon: Code2,
    link: "/session",
  },
  {
    title: "Learning Dashboard",
    description: "Keep track of your learning journey.",
    detail: "View your learning activity, upcoming sessions, progress, and learning milestones in one place.",
    icon: BookOpen,
    link: "/dashboard",
  },
  {
    title: "Expert Mentors",
    description: "Get help from people who know the field.",
    detail: "Connect with mentors who can help you understand difficult concepts and guide your projects.",
    icon: Users,
    link: "/booking",
  },
];

const questions = [
  {
    question: "Which language is mainly used to structure web pages?",
    options: ["Python", "HTML", "Java", "C++"],
    answer: "HTML",
    explanation: "HTML defines the structure and content of a web page.",
  },
  {
    question: "Which keyword declares a variable in modern JavaScript?",
    options: ["let", "print", "echo", "define"],
    answer: "let",
    explanation: "The let keyword declares a block-scoped variable in JavaScript.",
  },
  {
    question: "Which data structure stores key-value pairs in Python?",
    options: ["List", "Tuple", "Dictionary", "String"],
    answer: "Dictionary",
    explanation: "A Python dictionary stores data as key-value pairs.",
  },
];

const tips = [
  "Practice coding for 20 minutes every day. Consistency matters!",
  "Don't just watch tutorials. Build small projects while learning.",
  "When you get an error, read the message carefully before changing your code.",
  "Break big programming problems into smaller steps.",
  "Learn by explaining a concept in your own words.",
  "Save your projects using Git so you can track your progress.",
];

export default function HomePage() {
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [selectedFeature, setSelectedFeature] = useState<number | null>(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [checked, setChecked] = useState(false);
  const [tip, setTip] = useState(tips[0]);

  const currentQuestion = questions[questionIndex];

  function nextQuestion() {
    setQuestionIndex((previous) => (previous + 1) % questions.length);
    setSelectedAnswer("");
    setChecked(false);
  }

  function randomTip() {
    const randomIndex = Math.floor(Math.random() * tips.length);
    setTip(tips[randomIndex]);
  }

  return (
    <main className="min-h-screen bg-[#F0F9FF] text-slate-800">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-teal-200/40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm">
              <Sparkles size={16} />
              Your journey into technology starts here
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl">
              Learn Skills.
              <span className="block text-sky-600">Build Projects.</span>
              <span className="block text-teal-700">Grow Together.</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Welcome to TechTutor! Learn programming, practice coding, and
              connect with mentors who help turn your ideas into reality.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/register"
                className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-7 py-4 font-bold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-1 hover:bg-sky-700"
              >
                Start Learning <ArrowRight size={19} />
              </Link>

              <Link
                href="/booking"
                className="rounded-xl border border-sky-300 bg-white px-7 py-4 font-bold text-sky-700 transition hover:-translate-y-1 hover:bg-sky-50"
              >
                Find a Mentor
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-7 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle className="text-teal-600" size={18} />
                Personal learning
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-teal-600" size={18} />
                Practical projects
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="text-teal-600" size={18} />
                Expert guidance
              </div>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-3xl border border-sky-100 bg-white p-6 shadow-2xl shadow-sky-100">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">Your learning space</p>
                  <h2 className="text-xl font-bold text-slate-900">
                    Welcome, Learner!
                  </h2>
                </div>
                <div className="rounded-2xl bg-sky-100 p-3 text-sky-700">
                  <GraduationCap size={30} />
                </div>
              </div>

              <div className="rounded-2xl bg-sky-50 p-5">
                <div className="mb-3 flex items-center gap-3">
                  <div className="rounded-xl bg-white p-3 text-sky-600">
                    <Code2 size={25} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">Keep Building!</p>
                    <p className="text-sm text-slate-500">
                      Every line of code counts.
                    </p>
                  </div>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-sky-100">
                  <div className="h-full w-2/3 rounded-full bg-sky-500" />
                </div>
                <p className="mt-2 text-right text-xs text-slate-500">
                  Your progress is your journey
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-teal-50 p-4">
                  <Video className="mb-3 text-teal-700" size={25} />
                  <p className="font-bold">Live Sessions</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Learn with mentors
                  </p>
                </div>
                <div className="rounded-2xl bg-amber-50 p-4">
                  <Trophy className="mb-3 text-amber-600" size={25} />
                  <p className="font-bold">Challenges</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Test your skills
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 -top-5 rounded-2xl bg-teal-600 p-4 text-white shadow-lg">
              <Rocket size={28} />
            </div>
          </div>
        </div>
      </section>

      {/* TOPICS SECTION */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-teal-700">
              Explore and learn
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Choose Your Learning Path
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Select a topic to explore what you can learn and build.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((topic, index) => {
              const Icon = topic.icon;
              return (
                <button
                  key={topic.title}
                  onClick={() => setSelectedTopic(index)}
                  className="group rounded-3xl border border-slate-100 bg-[#F8FCFF] p-6 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:border-sky-300 hover:shadow-xl"
                >
                  <div className={`mb-5 inline-flex rounded-2xl p-4 ${topic.color}`}>
                    <Icon size={30} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {topic.title}
                  </h3>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-slate-500">
                    {topic.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-sky-700">
                    Explore path <ArrowRight size={17} className="transition group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-widest text-sky-700">
              Everything in one place
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Make Learning More Powerful
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-500">
              Discover tools designed to make your learning experience easier
              and more interactive.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <button
                  key={feature.title}
                  onClick={() => setSelectedFeature(index)}
                  className="group rounded-3xl border border-sky-100 bg-white p-6 text-left shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <div className="mb-5 inline-flex rounded-2xl bg-sky-100 p-4 text-sky-700 transition group-hover:bg-sky-600 group-hover:text-white">
                    <Icon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-3 min-h-16 text-sm leading-6 text-slate-500">
                    {feature.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 font-bold text-sky-700">
                    Learn more <ArrowRight size={17} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* DAILY QUIZ */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-100 px-4 py-2 text-sm font-bold text-amber-700">
              <Target size={17} /> Daily Coding Challenge
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
              Challenge Your Brain!
            </h2>
            <p className="mt-4 max-w-lg leading-7 text-slate-500">
              Take a quick coding quiz. Test what you know, learn something
              new, and keep improving every day.
            </p>
            <div className="mt-6 flex items-center gap-3 text-sm text-slate-500">
              <Brain className="text-teal-600" size={22} />
              Question {questionIndex + 1} of {questions.length}
            </div>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-[#F0F9FF] p-6 shadow-sm md:p-8">
            <h3 className="text-xl font-bold text-slate-900">
              {currentQuestion.question}
            </h3>

            <div className="mt-6 grid gap-3">
              {currentQuestion.options.map((option) => {
                const isCorrect = checked && option === currentQuestion.answer;
                const isWrong =
                  checked &&
                  selectedAnswer === option &&
                  option !== currentQuestion.answer;

                return (
                  <button
                    key={option}
                    disabled={checked}
                    onClick={() => setSelectedAnswer(option)}
                    className={`rounded-xl border p-4 text-left font-semibold transition ${
                      isCorrect
                        ? "border-teal-500 bg-teal-50 text-teal-800"
                        : isWrong
                        ? "border-red-300 bg-red-50 text-red-700"
                        : selectedAnswer === option
                        ? "border-sky-500 bg-sky-100 text-sky-800"
                        : "border-slate-200 bg-white hover:border-sky-300"
                    }`}
                  >
                    {option}
                    {isCorrect && <CheckCircle className="float-right" size={20} />}
                  </button>
                );
              })}
            </div>

            {checked && (
              <div className="mt-5 rounded-xl bg-white p-4 text-sm text-slate-700">
                <p className="font-bold">
                  {selectedAnswer === currentQuestion.answer
                    ? "Correct! Great job!"
                    : `The correct answer is ${currentQuestion.answer}.`}
                </p>
                <p className="mt-1">{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="mt-6">
              {!checked ? (
                <button
                  disabled={!selectedAnswer}
                  onClick={() => setChecked(true)}
                  className="w-full rounded-xl bg-sky-600 px-6 py-3 font-bold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  onClick={nextQuestion}
                  className="w-full rounded-xl bg-teal-700 px-6 py-3 font-bold text-white transition hover:bg-teal-800"
                >
                  Next Question <ArrowRight className="ml-2 inline" size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CODING TIP */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl rounded-3xl bg-teal-800 p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="rounded-2xl bg-white/15 p-4">
              <Lightbulb size={38} />
            </div>
            <div className="flex-1">
              <p className="font-bold uppercase tracking-widest text-teal-200">
                TechTutor Learning Tip
              </p>
              <h2 className="mt-2 text-2xl font-extrabold">
                A Little Tip Goes a Long Way!
              </h2>
              <p className="mt-4 leading-7 text-teal-50">{tip}</p>
              <button
                onClick={randomTip}
                className="mt-6 rounded-xl bg-white px-5 py-3 font-bold text-teal-800 transition hover:bg-teal-100"
              >
                Give Me Another Tip <Sparkles className="ml-2 inline" size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-white px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">
          <div className="mx-auto mb-6 inline-flex rounded-2xl bg-sky-100 p-4 text-sky-700">
            <GraduationCap size={38} />
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 md:text-4xl">
            Ready to Start Your Tech Journey?
          </h2>
          <p className="mt-5 leading-7 text-slate-500">
            Learn something new, connect with mentors, and turn your ideas into
            real projects. Your next big step starts today!
          </p>
          <Link
            href="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-sky-600 px-8 py-4 font-bold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-1 hover:bg-sky-700"
          >
            Join TechTutor Now <ArrowRight size={19} />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#E0F2FE] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <h3 className="text-xl font-extrabold text-sky-800">TechTutor</h3>
            <p className="text-sm text-slate-600">Learn • Build • Grow</p>
          </div>
          <p className="text-center text-sm text-slate-500">
            © {new Date().getFullYear()} TechTutor. Keep learning, keep growing!
          </p>
        </div>
      </footer>

      {/* TOPIC POPUP */}
      {selectedTopic !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setSelectedTopic(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-bold text-teal-700">Your learning path</p>
                <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
                  {topics[selectedTopic].title}
                </h2>
              </div>
              <button
                aria-label="Close popup"
                onClick={() => setSelectedTopic(null)}
                className="rounded-full bg-slate-100 p-2 hover:bg-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-4 text-slate-500">
              {topics[selectedTopic].description}
            </p>

            <div className="mt-6 space-y-3">
              {topics[selectedTopic].path.map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-xl bg-sky-50 p-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-600 text-sm font-bold text-white">
                    {index + 1}
                  </span>
                  <span className="font-semibold text-slate-700">{step}</span>
                </div>
              ))}
            </div>

            <Link
              href="/register"
              className="mt-7 block rounded-xl bg-sky-600 px-5 py-3 text-center font-bold text-white hover:bg-sky-700"
            >
              Start This Learning Path
            </Link>
          </div>
        </div>
      )}

      {/* FEATURE POPUP */}
      {selectedFeature !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          onClick={() => setSelectedFeature(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="w-full max-w-md rounded-3xl bg-white p-7 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-extrabold text-slate-900">
                {features[selectedFeature].title}
              </h2>
              <button
                aria-label="Close popup"
                onClick={() => setSelectedFeature(null)}
                className="rounded-full bg-slate-100 p-2 hover:bg-slate-200"
              >
                <X size={20} />
              </button>
            </div>

            <p className="mt-5 leading-7 text-slate-600">
              {features[selectedFeature].detail}
            </p>

            <Link
              href={features[selectedFeature].link}
              className="mt-7 flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 font-bold text-white hover:bg-teal-800"
            >
              Explore Feature <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      )}
    </main>
  );
}
