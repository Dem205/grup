export default function BrandWordmark({ variant = 'nav', className = '' }) {
  const isCompare = variant === 'compare';
  const isFooter = variant === 'footer';
  const leftDot = isFooter ? '#8c83df' : isCompare ? '#131618' : '#351264';
  const rightDot = isFooter ? '#f0a800' : isCompare ? '#351264' : '#8C83DF';
  const textFill = isFooter ? '#eeddfb' : isCompare ? '#131618' : '#111116';

  return (
    <svg
      className={
        className ||
        (isCompare ? 'h-[24px] w-auto' : isFooter ? 'h-[26px] w-auto' : 'h-[28px] w-auto')
      }
      viewBox="0 0 86 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Bespoke geometric umlaut dots centered directly above the 'u' */}
      <rect x="36.5" y="1.5" width="4.8" height="4.8" rx="1.3" fill={leftDot} />
      <rect x="44.2" y="1.5" width="4.8" height="4.8" rx="1.3" fill={rightDot} />
      <text
        x="0"
        y="28"
        fill={textFill}
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="28"
        letterSpacing="-1.4"
      >
        Grup
      </text>
    </svg>
  );
}
