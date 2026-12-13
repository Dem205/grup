export default function DeckIllustration({ artKey }) {
  if (artKey === 'import') {
    return (
      <svg
        className="deck-card__svg h-auto w-[min(260px,80%)] min-[861px]:w-[min(350px,100%)]"
        viewBox="0 0 360 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(-14 180 145)">
          <rect x="138" y="58" width="156" height="172" rx="14" fill="#C5DEFF" />
          <rect
            x="138"
            y="58"
            width="156"
            height="172"
            rx="14"
            fill="url(#halftone-blue)"
            opacity="0.35"
          />
          <rect x="164" y="92" width="98" height="8" rx="4" fill="#FFFFFF" />
          <rect x="164" y="114" width="106" height="8" rx="4" fill="#FFFFFF" />
          <rect x="164" y="136" width="84" height="8" rx="4" fill="#FFFFFF" />
          <rect x="164" y="158" width="102" height="8" rx="4" fill="#FFFFFF" />
          <rect x="164" y="180" width="76" height="8" rx="4" fill="#FFFFFF" />
          <path
            d="M78 214C78 228 92 238 112 238H154C162 238 168 232 168 224V200H78V214Z"
            fill="#181C26"
          />
          <path
            d="M66 56C66 47 73 40 82 40H142C149 40 155 44 159 50L168 62C171 66 176 69 182 69H196C205 69 212 76 212 85V206C212 215 205 222 196 222H82C73 222 66 215 66 206V56Z"
            fill="#73B3FF"
          />
          <path
            d="M66 112H212V206C212 215 205 222 196 222H82C73 222 66 215 66 206V112Z"
            fill="url(#halftone-blue)"
            opacity="0.55"
          />
          <path
            d="M124 108L178 150L153 155L164 182L149 188L138 161L121 177L124 108Z"
            fill="#14161D"
          />
        </g>
      </svg>
    );
  }

  if (artKey === 'rules') {
    return (
      <svg
        className="deck-card__svg h-auto w-[min(260px,80%)] min-[861px]:w-[min(350px,100%)]"
        viewBox="0 0 360 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M36 238C36 224 47 214 60 214C66 203 78 198 90 202V238H36Z"
          fill="#E6F1FF"
        />
        <path
          d="M254 238V194C268 182 292 184 302 200C318 200 330 214 330 238H254Z"
          fill="#E6F1FF"
        />
        <rect x="86" y="102" width="154" height="136" rx="4" fill="#3B8BFF" />
        <rect
          x="86"
          y="102"
          width="154"
          height="136"
          rx="4"
          fill="url(#halftone-blue)"
          opacity="0.65"
        />
        <polygon points="240,102 284,88 284,224 240,238" fill="#1E62E0" />
        <polygon
          points="240,102 284,88 284,224 240,238"
          fill="url(#halftone-dark)"
          opacity="0.5"
        />
        <polygon points="98,80 258,80 270,96 98,96" fill="#F4F7FC" />
        <polygon points="104,70 250,70 260,82 104,82" fill="#DCE7F7" />
        <polygon points="78,44 240,40 288,58 240,74 78,76" fill="#4C96FF" />
        <polygon
          points="78,44 240,40 240,74 78,76"
          fill="url(#halftone-white)"
          opacity="0.5"
        />
        <polygon points="240,40 288,58 288,82 240,74" fill="#1A5AD6" />
        <rect x="135" y="128" width="56" height="20" rx="10" fill="#14234A" />
        <rect x="106" y="176" width="32" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
        <text
          x="122"
          y="191"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="11"
          fill="#1E62E0"
        >
          11
        </text>
        <rect x="146" y="176" width="32" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
        <text
          x="162"
          y="191"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="11"
          fill="#1E62E0"
        >
          11
        </text>
        <rect x="186" y="176" width="32" height="22" rx="6" fill="#FFFFFF" fillOpacity="0.92" />
        <text
          x="202"
          y="191"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="11"
          fill="#1E62E0"
        >
          10
        </text>
      </svg>
    );
  }

  if (artKey === 'assign') {
    return (
      <svg
        className="deck-card__svg h-auto w-[min(260px,80%)] min-[861px]:w-[min(350px,100%)]"
        viewBox="0 0 360 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g transform="rotate(9 225 148)">
          <rect x="164" y="48" width="144" height="178" rx="14" fill="#FF6B8B" />
          <rect
            x="164"
            y="48"
            width="144"
            height="178"
            rx="14"
            fill="url(#halftone-dark)"
            opacity="0.28"
          />
          <rect x="184" y="76" width="70" height="14" rx="7" fill="#FFFFFF" fillOpacity="0.9" />
          <rect x="184" y="108" width="104" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="184" y="128" width="84" height="10" rx="5" fill="#FFFFFF" fillOpacity="0.55" />
          <rect x="184" y="168" width="96" height="28" rx="8" fill="#181822" />
          <text
            x="232"
            y="186"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="600"
            fontSize="10"
            fill="#FFFFFF"
          >
            PRESENTER
          </text>
        </g>
        <g transform="rotate(-7 132 146)">
          <rect x="58" y="46" width="154" height="186" rx="14" fill="#FFF4D4" />
          <rect
            x="58"
            y="46"
            width="154"
            height="186"
            rx="14"
            fill="url(#halftone-dark)"
            opacity="0.16"
          />
          <circle cx="192" cy="66" r="15" fill="#16161C" />
          <path
            d="M192 59V73M186 65L192 59L198 65"
            stroke="#FFBE0B"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="76" y="64" width="86" height="24" rx="12" fill="#351264" />
          <text
            x="119"
            y="80"
            textAnchor="middle"
            fontFamily="JetBrains Mono, monospace"
            fontWeight="700"
            fontSize="10"
            fill="#FFFFFF"
          >
            LEADER ★
          </text>
          <circle cx="88" cy="118" r="11" fill="#351264" fillOpacity="0.16" />
          <rect x="108" y="113" width="76" height="9" rx="4.5" fill="#16161C" />
          <circle cx="88" cy="150" r="11" fill="#1E6BF1" fillOpacity="0.22" />
          <rect x="108" y="145" width="64" height="9" rx="4.5" fill="#16161C" fillOpacity="0.65" />
          <circle cx="88" cy="182" r="11" fill="#B30E4B" fillOpacity="0.22" />
          <rect x="108" y="177" width="72" height="9" rx="4.5" fill="#16161C" fillOpacity="0.45" />
        </g>
        <circle cx="182" cy="216" r="24" fill="#14141A" />
        <path
          d="M172 212H192M187 207L192 212L187 217M192 222H172M177 217L172 222L177 227"
          stroke="#9BE8DA"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="deck-card__svg h-auto w-[min(260px,80%)] min-[861px]:w-[min(350px,100%)]"
      viewBox="0 0 360 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        x="110"
        y="48"
        width="174"
        height="194"
        rx="14"
        fill="#180832"
        transform="rotate(7 197 145)"
      />
      <g transform="rotate(-4 176 142)">
        <rect x="82" y="38" width="174" height="196" rx="14" fill="#B8E6E0" />
        <rect
          x="82"
          y="38"
          width="174"
          height="196"
          rx="14"
          fill="url(#halftone-plum)"
          opacity="0.28"
        />
        <rect x="102" y="60" width="44" height="20" rx="6" fill="#351264" />
        <text
          x="124"
          y="74"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="9.5"
          fill="#FFFFFF"
        >
          XLSX
        </text>
        <rect x="152" y="60" width="38" height="20" rx="6" fill="#14141A" />
        <text
          x="171"
          y="74"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="9.5"
          fill="#FFFFFF"
        >
          PDF
        </text>
        <rect x="196" y="60" width="40" height="20" rx="6" fill="#FFFFFF" />
        <text
          x="216"
          y="74"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontWeight="700"
          fontSize="9.5"
          fill="#14141A"
        >
          TXT
        </text>
        <rect x="102" y="102" width="132" height="10" rx="5" fill="#1A2226" fillOpacity="0.82" />
        <rect x="102" y="124" width="108" height="9" rx="4.5" fill="#1A2226" fillOpacity="0.45" />
        <rect x="102" y="144" width="124" height="9" rx="4.5" fill="#1A2226" fillOpacity="0.45" />
        <rect x="102" y="164" width="94" height="9" rx="4.5" fill="#1A2226" fillOpacity="0.45" />
        <rect x="102" y="188" width="132" height="22" rx="7" fill="#FFFFFF" fillOpacity="0.72" />
      </g>
      <g transform="translate(216 146)">
        <circle cx="44" cy="44" r="42" fill="#FFBE0B" />
        <circle cx="44" cy="44" r="42" fill="url(#halftone-dark)" opacity="0.18" />
        <path
          d="M27 45L39 57L62 32"
          stroke="#180832"
          strokeWidth="6.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
