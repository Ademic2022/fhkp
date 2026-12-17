/** Splits text into words that rise into place one after another. */
export default function SplitWords({
  text,
  start = 0,
  step = 90,
  className = "",
}: {
  text: string;
  start?: number;
  step?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span key={`${word}-${i}`}>
          {i > 0 && " "}
          <span
            className={`word-rise ${className}`}
            style={{ animationDelay: `${start + i * step}ms` }}
          >
            {word}
          </span>
        </span>
      ))}
    </>
  );
}
