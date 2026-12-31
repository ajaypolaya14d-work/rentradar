import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

const links = [['/properties', 'Properties'], ['/map', 'Map'], ['/about', 'About'], ['/contact', 'Contact'], ['/login', 'Log in']];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  return (
    <>
      <header className="border-b border-ink/10">
        <div className="wrap flex flex-wrap items-center justify-between py-3">
          <Link to="/"><Logo /></Link>
          <button className="p-2 md:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            {open ? <X /> : <Menu />}
          </button>
          <nav className={`${open ? 'flex' : 'hidden'} w-full flex-col gap-3 pt-3 md:flex md:w-auto md:flex-row md:gap-6 md:pt-0`}>
            {links.map(([to, label]) => <NavLink key={to} to={to} className="font-semibold hover:text-radar">{label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main><Outlet /></main>
      <footer className="mt-16 bg-ink py-10 text-white">
        <div className="wrap">
          <p className="font-display text-lg">RentRadar</p>
          <p className="mt-2 text-sm text-white/80">Rental discovery for Indore. All listings shown are demo data.</p>
        </div>
      </footer>
    </>
  );
}
