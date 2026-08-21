// Minimal renderer for the small subset of markdown used in problem prompts:
// **bold**, `inline code`, and "- " bullet lists. Avoids pulling in a full
// markdown dependency for a handful of formatting rules.

function renderInline(text, keyPrefix) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return <code key={`${keyPrefix}-${i}`}>{part.slice(1, -1)}</code>;
    }
    return <span key={`${keyPrefix}-${i}`}>{part}</span>;
  });
}

export default function Prompt({ text }) {
  const blocks = text.trim().split(/\n\s*\n/);

  return (
    <>
      {blocks.map((block, bi) => {
        const lines = block.split("\n").filter((l) => l.trim().length > 0);
        const isList = lines.length > 0 && lines.every((l) => l.trim().startsWith("- "));

        if (isList) {
          return (
            <ul key={bi}>
              {lines.map((line, li) => (
                <li key={li}>{renderInline(line.trim().slice(2), `${bi}-${li}`)}</li>
              ))}
            </ul>
          );
        }

        return <p key={bi}>{renderInline(block, `${bi}`)}</p>;
      })}
    </>
  );
}
