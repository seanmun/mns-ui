import type { CSSProperties } from 'react'

// A sign: one word or number as a glass tube that flickers on. With
// no .mns-neon on the root (Increase Contrast) it is a plain inline span.
// A new value remounts it (the key), so a changed score flickers again.
export type Gas = 'green' | 'amber' | 'cyan' | 'pink' | 'red'

// A steady, per-text start delay so tubes don't all catch at once.
const delayOf = (s: string) => [...s].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % 700

export function Tube({ children, gas = 'green', className = '' }: { children: string | number; gas?: Gas; className?: string }) {
  const text = String(children)
  return (
    <span
      key={text}
      className={'neon-tube ' + className}
      data-text={text}
      data-gas={gas}
      style={{ '--neon-d': `${delayOf(text + gas)}ms` } as CSSProperties}
    >
      {text}
    </span>
  )
}
