import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Code2, Menu, X } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/pathways', label: 'Pathways' },
  { path: '/team', label: 'Team' },
  { path: '/impact', label: 'Impact' },
  { path: '/gallery', label: 'Gallery' },
  { path: '/blog', label: 'Blog' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contact', label: 'Contact' },
];

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [location.pathname]);

  return (
    <nav className={`sticky top-0 z-50 bg-white/95 backdrop-blur-xl border-b border-[#e8e8ed] transition-shadow duration-300 ${scrolled ? 'shadow-sm' : ''}`}>
      <div className="flex justify-between items-center px-5 sm:px-8 py-3 max-w-[1200px] mx-auto min-h-[56px]">
        <Link to="/" className="flex items-center gap-2.5 shrink-0 whitespace-nowrap text-[15px] font-semibold tracking-tight text-[#1d1d1f]">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#0066cc] text-white"><Code2 className="w-4 h-4" /></span>
          <span>Bit by Bit Coding</span>
        </Link>
        <div className="hidden lg:flex items-center gap-6 mx-6 whitespace-nowrap text-[12px] font-normal text-[#424245]">
          {navLinks.map(link => (
            <Link key={link.path} to={link.path} aria-current={location.pathname === link.path ? 'page' : undefined}
              className={`transition-colors hover:text-[#0066cc] ${location.pathname === link.path ? 'text-[#0066cc]' : ''}`}>
              {link.label}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <Link to="/apply" className="hidden sm:inline-flex items-center rounded-full bg-[#0066cc] text-white text-[13px] px-5 py-2.5 font-medium transition-colors hover:bg-[#0071e3]">
            Apply now
          </Link>
          <button className="lg:hidden p-2 text-[#1d1d1f]" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="lg:hidden absolute left-0 right-0 top-full bg-white border-t border-[#e8e8ed] shadow-lg">
          <div className="flex flex-col px-6 py-3">
            {navLinks.map(link => (
              <Link key={link.path} to={link.path} className={`py-3 border-b border-[#f0f0f2] text-[15px] ${location.pathname === link.path ? 'text-[#0066cc]' : 'text-[#1d1d1f]'}`}>{link.label}</Link>
            ))}
            <Link to="/apply" className="mt-4 mb-2 text-center rounded-full bg-[#0066cc] text-white px-5 py-3 text-sm">Apply now</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
