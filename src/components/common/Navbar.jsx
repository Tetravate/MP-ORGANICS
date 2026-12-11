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
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#224229]/12 bg-[#F8F4E3]/95 backdrop-blur-md">
      <div className="site-container flex min-h-[72px] items-center justify-between gap-3 py-2">
        <Link
          to="/"
          className="flex min-h-[44px] min-w-0 items-center gap-2.5 rounded-lg sm:gap-3 focus-visible:outline-[#224229]"
          aria-label={`${company.companyName} homepage`}
        >
          <img
            src="/logo/mp-organics-mark.svg"
            alt=""
            width="36"
            height="36"
            className="h-9 w-9 shrink-0"
          />
          <span className="truncate font-display text-lg font-bold tracking-tight text-[#224229] sm:text-xl">
            {company.companyName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Main navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `inline-flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap xl:px-5 ${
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

        <div className="hidden items-center lg:flex">
          <Button to="/contact" variant="primary" size="sm">
            Contact Us
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#224229]/20 bg-white text-[#224229] transition-colors hover:border-[#FF6F61]/60 hover:bg-[#F8F4E3] lg:hidden cursor-pointer"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X size={22} weight="bold" /> : <List size={22} weight="bold" />}
        </button>
      </div>

      {mobileOpen ? (
        <>
          <div
            className="absolute inset-x-0 top-full z-30 h-[100dvh] bg-[#252A24]/30 lg:hidden"
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
          />
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-[#224229]/12 bg-[#F8F4E3] shadow-lg lg:hidden"
          >
            <div className="site-container pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
              <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-[44px] items-center rounded-xl px-4 py-3 text-base font-medium transition-colors ${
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
              <div className="mt-4 border-t border-[#224229]/12 pt-4">
                <Button
                  to="/contact"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </header>
  );
}
