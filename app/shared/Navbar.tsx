import { useState } from 'react';
import { FaLaptopCode, FaTimes, FaBars } from 'react-icons/fa';
import { NavLink } from 'react-router';

type NavLink = Array<{ to: string; label: string }>;

const NAV_LINKS: NavLink = [
  {
    to: '/',
    label: 'Home',
  },
  {
    to: '/projects',
    label: 'Projects',
  },
  {
    to: '/blog',
    label: 'Blog',
  },
  {
    to: '/about',
    label: 'About',
  },
  {
    to: '/contact',
    label: 'Contact',
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const base = 'transition hover:text-blue-400';
  const active = 'text-blue-400 font-semibold';
  const getLinkClass = ({ isActive }: { isActive: boolean }) => (isActive ? active : base);

  return (
    <nav className="bg-gray-800 border-b border-gray-700 shadow-md sticky top-0 z-50">
      <div className="max--6xl mx-auto px-5 py-4 flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2 text-lg font-bol text-bluee-300">
          <FaLaptopCode className="text-blue-400" />
          <span>The Friendly Developer</span>
        </NavLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            {NAV_LINKS.map(({ label, to }) => (
              <NavLink key={label} to={to} className={getLinkClass}>
                {label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Mobile nav */}

        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="cursor-pointer text-blu-400 text-xl"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={label}
              onClick={() => setMenuOpen(false)}
              to={to}
              className={getLinkClass}
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
}
