 "use client";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, Menu, X } from "lucide-react";
const links = [["Home","/"],["Dashboard","/dashboard"],["Book a session","/booking"],["Learning room","/session"],["Profile","/profile"]];
export default function Navbar() {
 const [open,setOpen]=useState(false);
 return <header className="sticky top-0 z-50 border-b border-sky-100 bg-white/90 backdrop-blur"><div className="container-page flex h-16 items-center justify-between">
 <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-forest"><span className="rounded-xl bg-skywash p-2 text-ocean"><BookOpen size={20}/></span>TechTutor</Link>
 <nav className="hidden items-center gap-6 md:flex">{links.map(([label,href])=><Link key={href} href={href} className="text-sm font-semibold text-slate-600 hover:text-ocean">{label}</Link>)}<Link href="/login" className="btn-outline text-sm">Log in</Link><Link href="/register" className="btn-primary text-sm">Get started</Link></nav>
 <button className="md:hidden" aria-label="Toggle menu" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
 {open&&<nav className="container-page flex flex-col gap-3 pb-5 md:hidden">{links.map(([label,href])=><Link onClick={()=>setOpen(false)} key={href} href={href}>{label}</Link>)}<Link href="/login">Log in</Link><Link href="/register">Get started</Link></nav>}</header>;
}
