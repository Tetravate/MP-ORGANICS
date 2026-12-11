import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { List, X } from '@phosphor-icons/react';
import { getCompanyInfo, getVideoSettings } from '../../services/contentService';
import Button from './Button';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const company = getCompanyInfo();
  const videos = getVideoSettings();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Products', to: '/products' },
    ...(videos.enabled ? [{ label: 'Videos', to: '/videos' }] : []),
    { label: 'About Us', to: '/about' },
    { label: 'Contact Us', to: '/contact' },
  ];

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#224229]/12 bg-[#F8F4E3]/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-[#224229]"
          aria-label={`${company.companyName} homepage`}
        >
          <img
            src="/logo/mp-organics-mark.svg"
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 shrink-0"
          />
          <span className="font-display text-xl font-bold tracking-tight text-[#224229]">
            {company.companyName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#224229]/10 text-[#224229] font-semibold'
                    : 'text-[#252A24]/85 hover:bg-[#224229]/8 hover:text-[#224229]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Button to="/contact" variant="primary" size="sm">
            Contact Us
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#224229]/20 bg-white text-[#224229] transition-colors hover:border-[#FF6F61]/60 hover:bg-[#F8F4E3] md:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
        </button>
      </div>

      {mobileOpen ? (
        <div
          id="mobile-navigation"
          className="border-t border-[#224229]/12 bg-[#F8F4E3] px-4 pb-6 pt-4 md:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#224229] text-white'
                      : 'text-[#252A24] hover:bg-[#224229]/8 hover:text-[#224229]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 pt-4 border-t border-[#224229]/12">
            <Button to="/contact" variant="primary" size="md" className="w-full">
              Contact Us
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
