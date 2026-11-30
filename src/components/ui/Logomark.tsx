interface LogomarkProps {
  className?: string;
}

export function Logomark({ className = 'size-7' }: LogomarkProps) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="8.5"
        className="fill-[#121211] stroke-transparent dark:fill-sunken dark:stroke-line-strong"
      />
      <path
        d="M10.75 10.25h4.75a5.75 5.75 0 0 1 0 11.5h-4.75V10.25Z"
        stroke="var(--accent)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
