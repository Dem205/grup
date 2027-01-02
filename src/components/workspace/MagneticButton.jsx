import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * GSAP cursor-origin flair button (matching CodePen GreenSock/pen/MWRPXMr).
 * The button stays stationary while a circular `.button__flair` fill blooms
 * from the cursor entry point, follows the pointer, and exits toward the nearest edge.
 */
export default function MagneticButton({
  children,
  flairClassName = 'bg-brand-plum-deep',
  className = '',
  contentClassName = 'inline-flex items-center gap-2',
  type = 'button',
  onClick,
  ...rest
}) {
  const buttonRef = useRef(null);
  const flairRef = useRef(null);

  useEffect(() => {
    const button = buttonRef.current;
    const flair = flairRef.current;
    if (!button || !flair) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    gsap.set(flair, { scale: 0, transformOrigin: '0 0' });

    const xSet = gsap.quickSetter(flair, 'xPercent');
    const ySet = gsap.quickSetter(flair, 'yPercent');

    const getXY = (event) => {
      const { left, top, width, height } = button.getBoundingClientRect();
      const xTransformer = gsap.utils.pipe(
        gsap.utils.mapRange(0, width || 1, 0, 100),
        gsap.utils.clamp(0, 100)
      );
      const yTransformer = gsap.utils.pipe(
        gsap.utils.mapRange(0, height || 1, 0, 100),
        gsap.utils.clamp(0, 100)
      );
      return {
        x: xTransformer(event.clientX - left),
        y: yTransformer(event.clientY - top),
      };
    };

    const onMouseEnter = (event) => {
      const { x, y } = getXY(event);
      gsap.killTweensOf(flair);
      xSet(x);
      ySet(y);
      gsap.to(flair, {
        scale: 1,
        duration: 0.4,
        ease: 'power2.out',
      });
    };

    const onMouseMove = (event) => {
      const { x, y } = getXY(event);
      gsap.to(flair, {
        xPercent: x,
        yPercent: y,
        duration: 0.4,
        ease: 'power2',
      });
    };

    const onMouseLeave = (event) => {
      const { x, y } = getXY(event);
      gsap.killTweensOf(flair);
      gsap.to(flair, {
        xPercent: x > 90 ? x + 20 : x < 10 ? x - 20 : x,
        yPercent: y > 90 ? y + 20 : y < 10 ? y - 20 : y,
        scale: 0,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    button.addEventListener('mouseenter', onMouseEnter);
    button.addEventListener('mousemove', onMouseMove);
    button.addEventListener('mouseleave', onMouseLeave);

    return () => {
      button.removeEventListener('mouseenter', onMouseEnter);
      button.removeEventListener('mousemove', onMouseMove);
      button.removeEventListener('mouseleave', onMouseLeave);
      gsap.killTweensOf(flair);
    };
  }, []);

  return (
    <button
      ref={buttonRef}
      type={type}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <span
        ref={flairRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-top-left [transform:scale(0)]"
      >
        <span
          className={`pointer-events-none absolute top-0 left-0 block aspect-square w-[225%] -translate-x-1/2 -translate-y-1/2 rounded-full ${flairClassName}`}
        />
      </span>
      <span
        className={`relative z-1 transition-colors duration-150 ease-in-out ${contentClassName}`}
      >
        {children}
      </span>
    </button>
  );
}
