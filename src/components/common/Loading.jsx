export default function Loading({ cards = 3 }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Loading content"
    >
      {Array.from({ length: cards }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-2xl border border-[#234B2C]/10 bg-white p-4 animate-pulse"
        >
          <div className="aspect-[4/3] w-full rounded-xl bg-[#E8DFA5]/40" />
          <div className="mt-4 h-4 w-24 rounded-full bg-[#E8DFA5]/50" />
          <div className="mt-3 h-6 w-3/4 rounded-lg bg-[#234B2C]/10" />
          <div className="mt-2 h-4 w-full rounded-lg bg-[#252A24]/10" />
          <div className="mt-1 h-4 w-2/3 rounded-lg bg-[#252A24]/10" />
        </div>
      ))}
    </div>
  );
}
