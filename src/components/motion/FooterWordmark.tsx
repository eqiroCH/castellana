const LETTERS = "CASTELLANA".split("");

/**
 * Outlined architectural «CASTELLANA» wordmark closing the footer.
 * Pure Server Component — zero client JS or scroll-linked layout reads.
 */
export function FooterWordmark() {
  return (
    <div aria-hidden="true" className="footer-wordmark">
      <p className="footer-wordmark-word">
        {LETTERS.map((letter, i) => (
          <span key={i}>{letter}</span>
        ))}
      </p>
    </div>
  );
}
