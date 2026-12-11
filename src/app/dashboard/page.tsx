
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  CalendarDays,
  Clock,
  Code2,
  GraduationCap,
  Users,
  Video,
  ArrowRight,
  Sparkles,
  Trophy,
} from "lucide-react";

type User = {
  name: string;
  email: string;
  role: "student" | "mentor";
};

type Booking = {
  id: string;
  mentorName: string;
  subject: string;
  date: string;
  time: string;
  status: string;
};

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem("techtutor-current-user");
    const storedBookings = localStorage.getItem("techtutor-bookings");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    if (storedBookings) {
      setBookings(JSON.parse(storedBookings));
    }
  }, []);

  const isMentor = user?.role === "mentor";

  const quickLinks = [
    {
      title: "Book a Mentor",
      description: "Find someone to guide your next project.",
      href: "/booking",
      icon: Users,
      color: "bg-sky-100 text-sky-700",
    },
    {
      title: "Coding Classroom",
      description: "Enter your coding practice space.",
      href: "/session",
      icon: Code2,
      color: "bg-teal-100 text-teal-700",
    },
    {
      title: "My Profile",
      description: "Update your personal information.",
      href: "/profile",
      icon: GraduationCap,
      color: "bg-amber-100 text-amber-700",
    },
  ];

  return (
    <main className="min-h-screen px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 to-teal-700 p-7 text-white shadow-lg sm:p-10">
          <div className="absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold">
              <Sparkles size={16} /> Your learning space
            </span>
            <h1 className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Hello{user?.name ? `, ${user.name.split(" ")[0]}` : ", Learner"}!
            </h1>
            <p className="mt-3 max-w-xl leading-7 text-sky-100">
              {isMentor
                ? "Welcome to your mentor workspace. Help learners build confidence and create great things."
                : "Ready to learn something new? Your next coding adventure starts right here."}
            </p>
            <Link
              href={isMentor ? "/session" : "/booking"}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-sky-800 transition hover:-translate-y-1 hover:bg-sky-50"
            >
              {isMentor ? "Open Classroom" : "Find a Mentor"}
              <ArrowRight size={18} />
            </Link>
          </div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">
                {isMentor ? "Booking requests" : "My bookings"}
              </span>
              <CalendarDays className="text-sky-600" size={23} />
            </div>
            <p className="mt-4 text-3xl font-extrabold text-slate-900">
              {bookings.length}
            </p>
            <p className="mt-1 text-sm text-slate-400">Saved in this browser</p>
          </div>

          <div className="rounded-2xl border border-teal-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">
                Learning area
              </span>
              <BookOpen className="text-teal-700" size={23} />
            </div>
            <p className="mt-4 text-xl font-extrabold text-slate-900">
              {isMentor ? "Mentoring" : "Coding"}
            </p>
            <p className="mt-1 text-sm text-slate-400">
              {isMentor ? "Support your learners" : "Keep practising daily"}
            </p>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-500">
                Next milestone
              </span>
              <Trophy className="text-amber-600" size={23} />
            </div>
            <p className="mt-4 text-xl font-extrabold text-slate-900">
              Keep growing!
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Your next achievement awaits.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Quick Access
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Jump straight into your favourite tools.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {quickLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group rounded-2xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`mb-5 inline-flex rounded-xl p-3 ${item.color}`}>
                    <Icon size={26} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-sky-700">
                    Open <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-10 rounded-3xl border border-sky-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {isMentor ? "Booking Requests" : "My Upcoming Sessions"}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your locally saved demo bookings.
              </p>
            </div>
            <Link href="/booking" className="text-sm font-bold text-sky-700 hover:underline">
              Book a session
            </Link>
          </div>

          {bookings.length === 0 ? (
            <div className="mt-7 rounded-2xl bg-sky-50 px-5 py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sky-700">
                <Video size={27} />
              </div>
              <h3 className="mt-4 font-bold text-slate-800">
                No sessions yet
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                Your bookings will appear here when you request a session.
              </p>
              <Link href="/booking" className="mt-5 inline-flex items-center gap-2 font-bold text-sky-700">
                Find a mentor <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-3">
              {bookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-100 p-4"
                >
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {booking.subject}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Mentor: {booking.mentorName}
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                      <CalendarDays size={14} /> {booking.date}
                      <Clock size={14} /> {booking.time}
                    </p>
                  </div>
                  <span className="rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold capitalize text-amber-700">
                    {booking.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
