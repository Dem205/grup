import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HalftoneDefs from '../components/common/HalftoneDefs';
import Navbar from '../components/landing/Navbar';
import HeroSection from '../components/landing/HeroSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import CompareSection from '../components/landing/CompareSection';
import TestimonialsSection from '../components/landing/TestimonialsSection';
import FaqSection from '../components/landing/FaqSection';
import FooterSection from '../components/landing/FooterSection';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion || !pageRef.current) return;

    const ctx = gsap.context(() => {
      // Hero subtle entrance
      gsap.from('.hero__headline-group, .hero__aside', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.lanyard-slot', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      // Problem vs. Solution backdrop parallax fallback if native CSS view-timeline is unsupported
      const hasNativeScrollTimeline = CSS.supports(
        '(animation-timeline: view()) and (animation-range: entry)'
      );

      if (!hasNativeScrollTimeline) {
        gsap.utils.toArray('.compare-orb').forEach((orb) => {
          const speed = parseFloat(orb.dataset.parallaxSpeed || '0.15');
          gsap.fromTo(
            orb,
            { y: speed * 320 },
            {
              y: speed * -220,
              ease: 'none',
              scrollTrigger: {
                trigger: '.compare-section',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      }

      // Interactive parallax lift on comparison header
      gsap.fromTo(
        '[data-parallax-header]',
        { y: 26 },
        {
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.compare-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      // Progressive staggered reveal on each checklist comparison row
      gsap.utils.toArray('.compare-row--item').forEach((row, index) => {
        const checkBadge = row.querySelector('.compare-badge--check');
        gsap.from(row, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          delay: Math.min(index * 0.04, 0.2),
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: row,
            start: 'top 96%',
            once: true,
          },
        });

        if (checkBadge) {
          gsap.from(checkBadge, {
            scale: 0.55,
            rotation: -12,
            duration: 0.52,
            delay: 0.08,
            ease: 'back.out(2)',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: row,
              start: 'top 96%',
              once: true,
            },
          });
        }
      });

      // Testimonials Bento Grid smooth staggered entrance
      gsap.from('.bento-card', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 94%',
          once: true,
        },
      });

      // Monumental Footer wordmark subtle reveal rise
      gsap.from('.footer-monument__svg', {
        y: 44,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.footer-monument',
          start: 'top 94%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} id="top">
      <HalftoneDefs />
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <CompareSection />
        <TestimonialsSection />
        <FaqSection />
      </main>
      <FooterSection />
    </div>
  );
}
