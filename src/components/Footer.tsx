import Link from "next/link";
import { GraduationCap, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-sky-100 bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <span className="rounded-xl bg-sky-100 p-2 text-sky-700">
              <GraduationCap size={25} />
            </span>

            <span className="text-xl font-extrabold text-slate-800">
              Tech<span className="text-sky-600">Tutor</span>
            </span>
          </Link>

          <p className="mt-4 max-w-sm text-sm leading-7 text-slate-500">
            Helping students learn technology, build practical skills, and grow
            with guidance from experienced mentors.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-slate-800">Quick Links</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
            <Link href="/" className="hover:text-sky-600">
              Home
            </Link>

            <Link href="/dashboard" className="hover:text-sky-600">
              Dashboard
            </Link>

            <Link href="/login" className="hover:text-sky-600">
              Login
            </Link>

            <Link href="/register" className="hover:text-sky-600">
              Register
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-slate-800">Connect With Us</h3>

          <div className="mt-4 flex gap-3">
            <a
              href="mailto:support@techtutor.example"
              aria-label="Email TechTutor"
              className="rounded-xl bg-sky-50 p-3 text-sky-700 hover:bg-sky-100"
            >
              <Mail size={19} />
            </a>

            <a
              href="https://github.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-xl bg-sky-50 p-3 text-sky-700 hover:bg-sky-100"
            >
              <Github size={19} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="rounded-xl bg-sky-50 p-3 text-sky-700 hover:bg-sky-100"
            >
              <Linkedin size={19} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} TechTutor. All rights reserved.
      </div>
    </footer>
  );
}
