/** AEO lead under the H1. Line breaks (`\n`) in `text` are joined into one flowing paragraph. */
export function DirectAnswerLead({ text }: { text: string }) {
  const merged = text.replace(/\s*\n+\s*/g, " ").trim();
  return (
    <p
      className="mb-6 max-w-3xl text-pretty text-base font-medium leading-relaxed text-foreground md:text-lg"
      role="doc-subtitle"
    >
      {merged}
    </p>
  );
}
