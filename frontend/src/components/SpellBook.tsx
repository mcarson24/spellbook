import { useId } from "react"

export const SpellBook = ({ size = 32 }: { size?: number }) => {
  const id = useId()

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 448 512"
      fill="currentColor"
      role="img"
      aria-labelledby={`${id}-title ${id}-description`}
      width={size}
      height={size}
      className="text-inherit"
    >
      <title id={`${id}-title`}>Spell Book</title>
      <desc id={`${id}-description`}>
        A solid closed book with rounded binding, a narrow spine seam, a page
        inset, and sparkles cut out of its cover.
      </desc>
      <defs>
        <mask
          id={`${id}-sparkle-cutout`}
          x="0"
          y="0"
          width="448"
          height="512"
          maskUnits="userSpaceOnUse"
          style={{ maskType: "luminance" }}
        >
          <rect width="448" height="512" fill="white" />
          <path
            d="M80 48v288"
            fill="none"
            stroke="black"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <g
            transform="translate(108 60) scale(11)"
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
            <path d="M20 3v4M22 5h-4M4 17v2M5 18H3" />
          </g>
        </mask>
      </defs>
      <path
        mask={`url(#${id}-sparkle-cutout)`}
        d="M0 96C0 43 43 0 96 0L384 0l32 0c17.7 0 32 14.3 32 32l0 320c0 17.7-14.3 32-32 32l0 64c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0L96 512c-53 0-96-43-96-96L0 96zM64 416c0 17.7 14.3 32 32 32l256 0 0-64L96 384c-17.7 0-32 14.3-32 32z"
      />
    </svg>
  )
}
