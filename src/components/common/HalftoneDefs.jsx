export default function HalftoneDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <defs>
        <pattern id="halftone-dark" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.35" fill="#14141a" fillOpacity="0.34" />
        </pattern>
        <pattern id="halftone-blue" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2.2" cy="2.2" r="1.4" fill="#0d3c99" fillOpacity="0.32" />
        </pattern>
        <pattern id="halftone-white" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.25" fill="#ffffff" fillOpacity="0.28" />
        </pattern>
        <pattern id="halftone-plum" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="2.2" cy="2.2" r="1.35" fill="#1f093d" fillOpacity="0.28" />
        </pattern>
      </defs>
    </svg>
  );
}
