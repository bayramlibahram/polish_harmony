export default function Artwork({ index }) {
  return (
    <svg
      className="art"
      viewBox="0 0 112 90"
      aria-hidden="true"
      stroke="#23211f"
      fill="white"
      strokeWidth="2.6"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {index === 0 ? (
        <g transform="rotate(-9 52 50)">
          <path
            fill="#ff5446"
            d="M9 28Q30 23 54 36Q72 24 101 27L100 76Q81 71 55 82Q28 69 10 76Z"
          />
          <path d="M15 20Q35 16 54 30Q76 17 95 20V68Q75 65 54 76Q34 63 15 68ZM54 30V76" />
          <path
            d="M24 32Q34 31 44 37M24 42Q34 41 44 47M24 52L37 54M64 37Q74 32 86 32M64 47Q74 42 86 42M64 57L78 54"
            fill="none"
          />
          <path d="M51 19L47 8M61 18L67 7M70 21L78 17" stroke="#ef392f" />
        </g>
      ) : index === 1 ? (
        <g transform="rotate(8 55 46)">
          <rect x="19" y="12" width="58" height="70" rx="5" fill="#ffc443" />
          <path d="M25 18H71V76H25Z" />
          <rect x="34" y="7" width="28" height="13" rx="3" fill="#ffc443" />
          <path
            d="M32 33L36 37L42 28M32 48L36 52L42 43M32 63L36 67L42 58M49 34H62M49 49H61M49 64H56"
            fill="none"
          />
          <path fill="#ff5943" d="M61 61L91 17Q96 12 101 24L71 68L58 75Z" />
          <path d="M61 61L71 68M87 24L97 31M58 75L64 72L60 69Z" />
        </g>
      ) : (
        <g>
          <path d="M48 54C44 21 107 21 103 52Q102 65 88 70L94 82L73 73Q48 72 48 54Z" />
          <path
            fill="#91bcff"
            d="M13 64L21 50C-9 12 63 -5 73 26Q82 58 38 57Z"
          />
          <path d="M25 34H26M41 33H42M57 32H58" strokeWidth="6" />
          <path d="M70 54L90 52M63 62L82 61M80 22L86 10M87 28L101 22" />
        </g>
      )}
    </svg>
  );
}
