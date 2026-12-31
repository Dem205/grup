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

      // Monumental Footer wordmark subtle reveal rise (moves SVG and living Ü mascot dots together)
      gsap.from('.footer-wordmark-rig', {
        y: 38,
        opacity: 0,
        duration: 0.85,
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
