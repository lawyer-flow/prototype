const shapes = {
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      <circle cx="9" cy="7" r="4" />
    </>
  ),
  folder: (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14M5 12h14" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  back: (
    <>
      <path d="m12 19-7-7 7-7M5 12h14" />
    </>
  ),
  edit: (
    <>
      <path d="m14 5 5 5M4 20l5-1L21 7l-4-4L5 15z" />
    </>
  ),
  check: (
    <>
      <path d="m5 12 4 4L19 6" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12M18 6 6 18" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </>
  ),
  moon: (
    <>
      <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1a9 9 0 1 0 10.25 10.25Z" />
    </>
  ),
  palette: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2 2 0 0 0 1.3-3.5 1.5 1.5 0 0 1 1-2.6H18a3 3 0 0 0 3-3c0-5-4-9-9-9Z" />
      <circle cx="7.5" cy="11" r=".65" />
      <circle cx="10" cy="7" r=".65" />
      <circle cx="15" cy="7" r=".65" />
      <circle cx="17.5" cy="11" r=".65" />
    </>
  ),
  down: (
    <>
      <path d="m6 9 6 6 6-6" />
    </>
  ),
  next: (
    <>
      <path d="m9 6 6 6-6 6" />
    </>
  ),
  prev: (
    <>
      <path d="m15 6-6 6 6 6" />
    </>
  ),
  more: (
    <>
      <g fill="currentColor" stroke="none">
        <circle cx="5" cy="12" r="1.85" />
        <circle cx="12" cy="12" r="1.85" />
        <circle cx="19" cy="12" r="1.85" />
      </g>
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5M12 16.3v.2" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 6.5V12l3.5 2" />
    </>
  ),
  today: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <rect x="7.5" y="13.5" width="3" height="3" fill="currentColor" stroke="none" />
    </>
  ),
  upcoming: (
    <>
      <path d="M11 21H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5M16 3v4M8 3v4M3 10h18M14 18h7m-3-3 3 3-3 3" />
    </>
  ),
  tick: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 9a6 6 0 0 0-12 0c0 6-3 6-3 8h18c0-2-3-2-3-8M10 20c1 1.4 3 1.4 4 0" />
    </>
  ),
  panot: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      <circle cx="12" cy="12" r="3.1" />
      <path d="M9 9a3 3 0 1 1 6 0 3 3 0 1 1 0 6 3 3 0 1 1-6 0 3 3 0 1 1 0-6Z" />
    </>
  ),
  city: (
    <>
      <path d="M4 21V5l10-2v18M14 8l6 1v12M2 21h20M8 8h2M8 12h2M8 16h2M17 12h.2M17 16h.2" />
    </>
  ),
  trash: (
    <>
      <path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="7" r="4" />
      <path d="M4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2" />
    </>
  ),
  up: (
    <>
      <path d="M12 20V4m-6 6 6-6 6 6" />
    </>
  ),
  move: (
    <>
      <path d="M12 4v16m-6-6 6 6 6-6" />
    </>
  ),
  undo: (
    <>
      <path d="M9 5 3 11l6 6M3 11h11a6 6 0 0 1 6 6v2" />
    </>
  ),
  note: (
    <>
      <path d="M5 3h14v12l-6 6H5zM13 21v-6h6M9 8h6M9 12h3" />
    </>
  ),
  phases: (
    <>
      <path d="m3 6 2 2 3-4m-5 9 2 2 3-4m-5 8h4m5-13h9m-9 7h9m-9 6h9" />
    </>
  ),
  refresh: (
    <>
      <path d="M4 4v6h6M4 10a8.3 8.3 0 1 1 .8 6" />
    </>
  ),
}

export type Glyph = keyof typeof shapes

export function Icon({ name, cls = '' }: { name: Glyph; cls?: string }) {
  return (
    <svg className={cls} viewBox="0 0 24 24" aria-hidden="true">
      {shapes[name]}
    </svg>
  )
}
