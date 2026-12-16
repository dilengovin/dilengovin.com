import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
} as const;

export function GitHubIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const stroke = {
  ...base,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function MailIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

export function FileIcon(props: IconProps) {
  return (
    <svg {...stroke} {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  );
}

/** University of Arizona "Block A" in its brand colors (from Wikimedia Commons). */
export function ArizonaBlockAIcon(props: IconProps) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 252 232.79"
      aria-hidden
      {...props}
    >
      <g transform="matrix(.5 0 0 .5 1.2339 1.1773)">
        <path
          d="m402.8 0.048948v149.89l-15.181-0.0734 60.505 161.63 51.877 0.0674v150.01h-500v-149.81l51.51 0.06 61.04-162.09-15.508 0.04 0.061-149.78 305.7 0.049z"
          fill="#fff"
        />
        <path
          d="m250.01 55.622h96.565v38.623h-40.116l105.47 271.85h31.195v39.994h-130.73v-38.911h-36.696v76.298h206.33v-113.77l-46.333 0.0795-74.273-198.01h23.326v-113.7h-134.75-134.75v113.7h23.332l-74.279 197.76-46.333 0.17132v113.77h206.35v-76.298h-36.708v38.911h-130.73v-39.994h31.195l105.47-271.85h-40.11v-38.623h96.565z"
          fill="#00205C"
        />
        <path
          d="m249.91 55.971 107.09 277.7s13.719 33.796 36.004 33.796h-77.975s3.9162 0.56908 7.8201-5.9355c2.2335-3.7143 0.34879-9.2887 0.34879-9.2887l-24.115-61.992h-49.179-48.977l-24.146 61.992s-1.8418 5.5744 0.3855 9.2887c3.8856 6.5046 7.7896 5.9355 7.7896 5.9355h-77.969c22.273 0 36.011-33.796 36.011-33.796l106.92-277.7m-0.0856 204.84h37.724l-36.984-97.415-38.293 97.415h37.553z"
          fill="#C10230"
        />
      </g>
    </svg>
  );
}

export function ArrowUpRightIcon(props: IconProps) {
  return (
    <svg {...stroke} width={14} height={14} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowLeftIcon(props: IconProps) {
  return (
    <svg {...stroke} width={14} height={14} {...props}>
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
  );
}
