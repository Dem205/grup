import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const VARIANT_CLASSES = {
  plum: 'bg-brand-plum text-white shadow-[0_4px_12px_-6px_rgba(53,18,100,0.28)] hover:border-black hover:text-black hover:shadow-none',
  gold: 'bg-pop-gold text-brand-plum-deep shadow-[0_4px_12px_-6px_rgba(240,168,0,0.26)] hover:border-black hover:text-black hover:shadow-none',
  danger: 'bg-accent-rose text-white shadow-[0_4px_12px_-6px_rgba(217,38,98,0.28)] hover:border-black hover:text-black hover:shadow-none',
  ink: 'bg-ink-primary text-white shadow-[0_4px_12px_-6px_rgba(17,17,22,0.26)] hover:border-black hover:text-black hover:shadow-none',
};

/**
 * Shared GSAP cursor-origin flair button (matching CodePen GreenSock/pen/MWRPXMr).
 * Stays stationary while a circular fill blooms from the pointer entry point,
 * tracks the cursor inside the pill, and collapses toward the exit edge on leave.
 */
export default function MagneticButton({
  as: Component = 'button',
  variant = 'plum',
  flairClassName = 'bg-white',
  className = '',
  contentClassName = 'inline-flex items-center gap-2',
  type,
  children,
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

  const elementProps = Component === 'button' ? { type: type || 'button', ...rest } : rest;
  const variantClasses = VARIANT_CLASSES[variant] || VARIANT_CLASSES.plum;

  return (
    <Component
      ref={buttonRef}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-transparent font-display font-semibold transition-[color,border-color,box-shadow] duration-150 ${variantClasses} ${className}`}
      {...elementProps}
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
    </Component>
  );
}
