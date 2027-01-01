export function EssenceArt() {
  return (
    <svg
      className="essence-art"
      viewBox="0 0 520 560"
      role="img"
      aria-label="Abstract gold and terracotta geometric artwork inspired by woven patterns"
    >
      <defs>
        <pattern id="weave" width="28" height="28" patternUnits="userSpaceOnUse">
          <path
            d="M14 1 27 14 14 27 1 14Z M14 7 21 14 14 21 7 14Z"
            fill="none"
            stroke="#d49b55"
            strokeWidth="1"
          />
        </pattern>
        <pattern id="stripes" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M0 0V10" stroke="#eab36b" strokeWidth="2" opacity=".48" />
        </pattern>
        <clipPath id="arch">
          <path d="M107 521V254a153 153 0 0 1 306 0v267Z" />
        </clipPath>
      </defs>
      <rect width="520" height="560" fill="#54271f" />
      <rect width="520" height="560" fill="url(#weave)" opacity=".27" />
      <circle cx="260" cy="233" r="184" fill="#a34e32" />
      <circle cx="260" cy="233" r="169" fill="none" stroke="#e4a966" strokeWidth="2" />
      <circle cx="260" cy="233" r="157" fill="none" stroke="#e4a966" />
      <path d="M107 521V254a153 153 0 0 1 306 0v267Z" fill="#e2a25f" />
      <g clipPath="url(#arch)">
        <rect x="107" y="101" width="306" height="420" fill="url(#stripes)" />
        <path d="M80 391 260 165 440 391 260 615Z" fill="#763423" />
        <path d="M105 391 260 196 415 391 260 586Z" fill="#c36b41" />
        <path d="M133 391 260 228 387 391 260 554Z" fill="url(#weave)" />
        <path d="M163 391 260 267 357 391 260 515Z" fill="#e8ad68" />
        <path d="M186 391 260 296 334 391 260 486Z" fill="#54271f" />
        <path d="M209 391 260 325 311 391 260 457Z" fill="#bc613b" />
        <path d="M231 391 260 354 289 391 260 428Z" fill="#efbb79" />
      </g>
      <path
        d="M42 521h436M42 531h436M26 35h42M26 35v42M494 35h-42M494 35v42"
        stroke="#e4a966"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}
