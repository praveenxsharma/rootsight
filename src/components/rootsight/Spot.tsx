import type { Product } from "@/data/marketing";

export function Spot({mode}:{mode:Product["mode"]}) {
  return <svg viewBox="0 0 300 175" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true" className="ink-spot">
    <path d="M36 151l225-2-165 7h97" strokeWidth="2"/>
    {mode==="malware" && <>
      <g transform="rotate(-13 130 90)">
        <rect x="82" y="14" width="80" height="131" rx="11" fill="currentColor"/>
        <rect x="90" y="14" width="80" height="131" rx="11" fill="var(--coffee)"/>
        <path d="M97 29h66v93H97z" fill="currentColor"/>
        <path d="M123 21h14"/><circle cx="131" cy="134" r="5"/>
        <path d="M116 72l11 12 24-26m-42-9 22-8 23 9-1 28q-1 14-22 30-21-14-22-32Z" stroke="var(--coffee)"/>
      </g>
      <path d="M160 76q65 61 66 16c0-21-38 4-2 30 26 19 44-9 33-46" strokeDasharray="4 6"/>
      <path d="M169 52l99-37-34 61-24-18-13 17-1-17Z" fill="var(--coffee)"/>
      <path d="M197 62l57-40-44 36m-34-36 6 9m6-18 4 12M58 58 39 46m12 22-18-2"/>
    </>}
    {mode==="osint" && <>
      <path d="M56 139l-16-93 49-8 16 10 82-11 12 98z" fill="currentColor"/>
      <path d="M68 111l6-87 106 9-9 89Z" fill="var(--coffee)"/>
      <path d="M86 40l40 3m-42 7 69 5m-69 2 59 5"/>
      <path d="M54 145l12-76 145-10-20 87Z" fill="var(--coffee)"/>
      <path d="M78 84l42-3-1 13-44 4Z" fill="currentColor"/>
      <circle cx="189" cy="72" r="43" fill="var(--coffee)"/>
      <circle cx="189" cy="72" r="36" strokeWidth="5"/>
      <path d="M213 107l35 40 14-13-39-36Z" fill="currentColor"/>
      <path d="M177 74q-10-23 9-25 17 0 10 21l15 14-44 8Z" fill="currentColor"/>
    </>}
    {mode==="llm" && <>
      <path d="M62 125l18-87 133 12 9 84-130 9Z" fill="currentColor"/>
      <path d="M85 137L79 28l101-7 23 20 8 97Z" fill="var(--coffee)"/>
      <path d="M180 21l2 23 21-3M98 54l43-2m-42 16 82-4m-81 15 71-4m-70 16 81-4m-81 16 46-2m-45 15 33-2" />
      <path d="M154 118l8-25 83-75 13 17-82 75Z" fill="currentColor"/>
      <path d="M168 96l7 9m5-15 62-58" stroke="var(--coffee)"/>
    </>}
    {mode==="vapt" && <>
      <path d="M108 82V58c0-56 86-57 86 0v23h-18V58c0-35-50-33-50 1v23Z" fill="var(--coffee)"/>
      <path d="M83 76l126-9 4 71-112 9-19-7Z" fill="currentColor"/>
      <path d="M99 81l110-14 4 71-112 9Z" fill="var(--coffee)"/>
      <path d="M152 110q-14-13 2-18 16 2 6 17l7 17-20 2Z" fill="currentColor"/>
      <path d="M199 104l29-11 26 6q4 32-20 46-30-8-35-41Z" fill="currentColor"/>
      <path d="M214 117l13 10 16-23" stroke="var(--coffee)" strokeWidth="5"/>
      <path d="M77 60 59 46m26 4-9-28m126 17 13-15"/>
    </>}
    {mode==="financial-intelligence" && <>
      <path d="M43 65l91-52 93 48-5 10-176 5Z" fill="currentColor"/>
      <circle cx="134" cy="45" r="13" fill="var(--coffee)"/>
      {[61,102,143,184].map(x=><path key={x} fill="var(--coffee)" d={`M${x} 74h22l-4 7 2 46 4 5h-27l5-7 2-44Z`}/>)}
      <path d="M51 134l178-4 6 12-191 3z" fill="currentColor"/>
      <g transform="rotate(14 230 111)"><ellipse cx="230" cy="111" rx="32" ry="40" fill="var(--coffee)"/>
        <ellipse cx="225" cy="111" rx="27" ry="39" fill="var(--coffee)"/>
        <path d="M214 92h23m-23 9h21m-19-9c17 0 14 21-1 20l17 18"/></g>
    </>}
  </svg>;
}
