/** A value a legal document still leaves open. Replace each one with the confirmed value before launch. */
export default function Tbc({ children }: { children: string }) {
  return <strong className="tbc">[{children}]</strong>;
}
