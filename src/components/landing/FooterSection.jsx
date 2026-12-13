import { Link } from 'react-router-dom';
import { FOOTER_COLUMNS } from '../../data/landingData';

export default function FooterSection() {
  return (
    <footer
      id="footer"
      className="overflow-clip bg-brand-lilac pt-[clamp(4rem,7vw,6rem)] pb-[clamp(1.75rem,3vw,2.5rem)] text-brand-plum"
    >
      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="mb-[clamp(3rem,6vw,5.25rem)] grid grid-cols-2 gap-x-6 gap-y-8 min-[861px]:grid-cols-4 min-[861px]:gap-9">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h2 className="m-0 mb-4 font-mono text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-brand-plum/56">
                {col.title}
              </h2>
              <ul className="m-0 flex list-none flex-col gap-[0.7rem] p-0">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="inline-block font-display text-[0.92rem] font-semibold text-brand-plum transition-all duration-200 hover:translate-x-[2px] hover:opacity-68"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="inline-block font-display text-[0.92rem] font-semibold text-brand-plum transition-all duration-200 hover:translate-x-[2px] hover:opacity-68"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Monumental Edge-to-Edge Uppercase GRÜP Display Wordmark (Honoring Image 6) */}
      <div
        className="footer-monument mb-[clamp(1.5rem,3vw,2.25rem)] w-full px-[clamp(0.75rem,2.2vw,2rem)]"
        aria-hidden="true"
      >
        <svg
          className="footer-monument__svg block h-auto w-full text-brand-plum"
          viewBox="0 0 1200 326"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* G */}
          <path
            fill="currentColor"
            d="M148 70C58 70 6 116 6 193C6 270 58 318 148 318C228 318 274 282 274 214V174H142V232H192C190 250 174 260 148 260C112 260 92 238 92 193C92 148 112 128 148 128C174 128 190 138 196 156H272C264 102 220 70 148 70Z"
          />
          {/* R */}
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M312 74H478C542 74 580 108 580 160C580 194 562 219 532 230L586 314H490L446 240H398V314H312V74ZM398 134V184H462C482 184 494 174 494 159C494 144 482 134 462 134H398Z"
          />
          {/* Ü */}
          <rect x="684" y="10" width="56" height="44" rx="8" fill="currentColor" />
          <rect x="774" y="10" width="56" height="44" rx="8" fill="currentColor" />
          <path
            fill="currentColor"
            d="M620 74H708V212C708 242 726 258 757 258C788 258 806 242 806 212V74H894V216C894 284 844 318 757 318C670 318 620 284 620 216V74Z"
          />
          {/* P */}
          <path
            fill="currentColor"
            fillRule="evenodd"
            clipRule="evenodd"
            d="M932 74H1096C1158 74 1196 110 1196 166C1196 222 1158 256 1096 256H1018V314H932V74ZM1018 134V196H1082C1102 196 1114 184 1114 165C1114 146 1102 134 1082 134H1018Z"
          />
        </svg>
      </div>

      <div className="mx-auto w-full max-w-[1280px] px-[clamp(1.25rem,4vw,3.5rem)]">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-[0.76rem] leading-[1.55] text-brand-plum/72">
          <p className="m-0">
            © 2026 Grüp. Intelligent team formation built for university
            lecturers, teaching assistants, and class representatives.
          </p>
          <p className="m-0">
            Built by <span className='text-[#f0a800] font-bold'>Ademilade</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
