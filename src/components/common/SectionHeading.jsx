export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl min-w-0 ${alignment} ${className}`.trim()}>
      {eyebrow ? (
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#224229]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF6F61]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </p>
      ) : null}
      <h2 className="heading-section font-semibold text-[#224229]">
        {title}
      </h2>
      {description ? (
        <p className="text-lead mt-3 max-w-2xl text-[#252A24]/80">
          {description}
        </p>
      ) : null}
    </div>
  );
}
