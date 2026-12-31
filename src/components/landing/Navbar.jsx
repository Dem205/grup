import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BrandWordmark from '../common/BrandWordmark';
import { NAV_LINKS } from '../../data/landingData';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);
  const drawerOpenRef = useRef(false);
  const showAnimRef = useRef(null);
  const isHiddenRef = useRef(false);

  useEffect(() => {
    drawerOpenRef.current = drawerOpen;
    if (drawerOpen && showAnimRef.current) {
      isHiddenRef.current = false;
      showAnimRef.current.play();
    }
  }, [drawerOpen]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    // GSAP directionally aware header: play() shows (yPercent: 0), reverse() hides (yPercent: -100)
    const showAnim = gsap
      .from(header, {
        yPercent: -100,
        paused: true,
        duration: 0.3,
        ease: 'power2.out',
      })
      .progress(1);

    showAnimRef.current = showAnim;
    isHiddenRef.current = false;

    let lastDirection = 0;
    let anchorY = window.scrollY;
    let prevY = window.scrollY;

    const reveal = () => {
      if (isHiddenRef.current) {
        isHiddenRef.current = false;
        showAnim.play();
      }
    };

    const hide = () => {
      if (!isHiddenRef.current) {
        isHiddenRef.current = true;
        showAnim.reverse();
      }
    };

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        const y = self.scroll();

        if (y < 96 || drawerOpenRef.current) {
          anchorY = y;
          prevY = y;
          lastDirection = self.direction;
          reveal();
          return;
        }

        if (self.direction !== lastDirection) {
          lastDirection = self.direction;
          anchorY = prevY;
        }

        if (self.direction === 1 && y - anchorY > 14) {
          hide();
        } else if (self.direction === -1 && anchorY - y > 6) {
          reveal();
        }

        prevY = y;
      },
    });

    return () => {
      trigger.kill();
      showAnim.kill();
      showAnimRef.current = null;
      gsap.set(header, { clearProps: 'transform' });
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [drawerOpen]);

  const handleFocusCapture = () => {
    if (isHiddenRef.current && showAnimRef.current) {
      isHiddenRef.current = false;
      showAnimRef.current.play();
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        id="site-nav"
        onFocusCapture={handleFocusCapture}
        className={`sticky top-0 z-100 flex h-[76px] items-center backdrop-blur-[14px] border-b transition-[background-color,border-color,box-shadow] duration-250 will-change-transform ${
          isScrolled
            ? 'bg-white/92 border-ink-primary/8 shadow-[0_6px_24px_-18px_rgba(17,17,22,0.14)]'
            : 'bg-white/72 border-transparent'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-8 px-[clamp(1.25rem,4vw,3.5rem)]">
          <a
            href="#top"
            className="inline-flex items-center select-none"
            aria-label="Grüp Home"
          >
            <BrandWordmark variant="nav" />
          </a>

          <nav className="flex items-center gap-8" aria-label="Primary navigation">
            <ul className="hidden min-[861px]:flex items-center gap-7 list-none m-0 p-0">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="nav-link-underline relative font-display text-[0.9rem] font-medium tracking-[-0.01em] text-ink-secondary transition-colors duration-200 hover:text-ink-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <Link
              to="/app"
              className="group hidden min-[861px]:inline-flex items-center justify-center gap-2 rounded-full bg-ink-primary px-5 py-[0.68rem] font-display text-[0.9rem] font-semibold tracking-[-0.015em] text-white border border-transparent transition-all duration-250 hover:-translate-y-px hover:bg-brand-plum hover:shadow-[0_10px_22px_-10px_rgba(53,18,100,0.55)]"
            >
              <span>Launch App</span>
              <span
                className="inline-flex transition-transform duration-250 group-hover:translate-x-[3px]"
                aria-hidden="true"
              >
                →
              </span>
            </Link>

            <button
              ref={toggleBtnRef}
              type="button"
              id="nav-toggle"
              aria-label={drawerOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen((prev) => !prev)}
              className="inline-flex min-[861px]:hidden h-[42px] w-[42px] flex-col items-center justify-center gap-[5px] rounded-[10px] border border-ink-primary/8 bg-white p-0"
            >
              <span
                className={`h-[1.8px] w-[18px] rounded-[2px] bg-ink-primary transition-transform duration-300 ${
                  drawerOpen ? 'translate-y-[3.4px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-[1.8px] w-[18px] rounded-[2px] bg-ink-primary transition-transform duration-300 ${
                  drawerOpen ? '-translate-y-[3.4px] -rotate-45' : ''
                }`}
              />
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-drawer"
        aria-hidden={!drawerOpen}
        className={`fixed inset-x-0 top-[76px] z-95 flex flex-col gap-4 border-b border-ink-primary/8 bg-white/97 px-[clamp(1.25rem,4vw,3.5rem)] pt-6 pb-8 backdrop-blur-[18px] transition-all duration-300 min-[861px]:hidden ${
          drawerOpen
            ? 'translate-y-0 opacity-100 visible pointer-events-auto'
            : '-translate-y-4 opacity-0 invisible pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={() => setDrawerOpen(false)}
            className="border-b border-ink-primary/8 py-[0.45rem] font-display text-[1.15rem] font-semibold text-ink-primary"
          >
            {item.label}
          </a>
        ))}
        <Link
          to="/app"
          onClick={() => setDrawerOpen(false)}
          className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink-primary px-5 py-[0.72rem] font-display text-[0.95rem] font-semibold text-white transition-all duration-250 hover:bg-brand-plum"
        >
          <span>Launch App</span>
          <span
            className="inline-flex transition-transform duration-250 group-hover:translate-x-[3px]"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
      </div>
    </>
  );
}
