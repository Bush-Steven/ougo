import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/move-to-kenya', label: 'Move to Kenya' },
  { to: '/explore-kenya', label: 'Explore Kenya' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-navy-deep/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2">
        <Link to="/" aria-label="OUgo home"><Logo className="h-16" /></Link>
        <nav className="hidden items-center gap-7 text-sm lg:flex" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'}
              className={({ isActive }) => `pb-1 hover:text-gold ${isActive ? 'border-b border-gold' : ''}`}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/book" className="btn-gold">Book a Consultation</Link>
          <Link to="/portal" className="btn-outline">Client Portal</Link>
        </nav>
        <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-white/10 px-5 py-5 lg:hidden" aria-label="Mobile">
          {links.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>)}
          <Link to="/book" onClick={() => setOpen(false)} className="btn-gold">Book a Consultation</Link>
          <Link to="/portal" onClick={() => setOpen(false)} className="btn-outline">Client Portal</Link>
        </nav>
      )}
    </header>
  );
}
